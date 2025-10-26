import { useState, useRef } from 'react';
import Header from './Header';
import MessageList from './MessageList';
import InputBar from './InputBar';
import { searchVerifiedContent, formatContextForAI } from '../utils/verifiedContent';

export default function ChatInterface({
  isOnline,
  useOnlineMode,
  useOfflineMode,
  geminiGenerate,
  offlineGenerate,
  isGenerating,
  offlineDownloadProgress,
  offlineReady
}) {
  const [messages, setMessages] = useState([]);
  const abortControllerRef = useRef(null);

  const handleSendMessage = async (userMessage) => {
    // Add user message
    const userMsg = {
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Search verified content for context (but don't show it directly)
    const { relatedEntries } = searchVerifiedContent(userMessage);
    const verifiedContext = relatedEntries.length > 0
      ? formatContextForAI(relatedEntries.slice(0, 2))
      : '';

    // Create abort controller for cancellation
    abortControllerRef.current = new AbortController();

    if (useOnlineMode && geminiGenerate) {
      // Online mode: Use Gemini with structured output
      const aiMsg = {
        role: 'assistant',
        content: '',
        structured: null,
        timestamp: new Date(),
        streaming: true,
      };
      setMessages((prev) => [...prev, aiMsg]);

      try {
        const response = await geminiGenerate(userMessage, verifiedContext);

        // Update message with structured response if available
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];

          if (response.structured) {
            lastMsg.structured = response.structured;
            lastMsg.content = '';
          } else {
            lastMsg.content = response.raw;
          }

          lastMsg.streaming = false;
          return newMessages;
        });

      } catch (error) {
        console.error('Error generating response:', error);
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'assistant',
            content: 'Sorry, I encountered an error. Please try again.',
            timestamp: new Date(),
            streaming: false,
          };
          return newMessages;
        });
      }

    } else if (useOfflineMode && offlineGenerate) {
      // Offline mode: Use local model (simple chat)
      const aiMsg = {
        role: 'assistant',
        content: '',
        timestamp: new Date(),
        streaming: true,
      };
      setMessages((prev) => [...prev, aiMsg]);

      try {
        // Build system prompt with verified context
        let systemPrompt = 'You are an emergency assistance AI. Provide clear, concise, and helpful guidance for emergency situations. Keep responses under 200 words.';

        if (verifiedContext) {
          systemPrompt += `\n\nRelevant verified information:\n\n${verifiedContext}\n\nUse this information to help answer the question.`;
        }

        // Get chat history (last 4 messages)
        const chatHistory = messages.slice(-4).map(msg => ({
          role: msg.role,
          content: msg.content
        }));
        chatHistory.push({ role: 'user', content: userMessage });

        // Generate response with streaming
        await offlineGenerate(
          chatHistory,
          (chunk, fullResponse) => {
            setMessages((prev) => {
              const newMessages = [...prev];
              const lastMsg = newMessages[newMessages.length - 1];
              lastMsg.content = fullResponse;
              return newMessages;
            });
          },
          systemPrompt
        );

        // Mark streaming as complete
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          lastMsg.streaming = false;
          return newMessages;
        });

      } catch (error) {
        console.error('Error generating response:', error);
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'assistant',
            content: 'Sorry, I encountered an error generating a response. Please try again.',
            timestamp: new Date(),
            streaming: false,
          };
          return newMessages;
        });
      }

    } else {
      // No AI available - show error
      const errorMsg = {
        role: 'assistant',
        content: isOnline
          ? 'Online mode unavailable. Offline model is still downloading...'
          : 'You are offline and the offline model is not ready yet. Please connect to the internet or wait for the model to finish downloading.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleStopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Mark last message as stopped
    setMessages((prev) => {
      const newMessages = [...prev];
      const lastMsg = newMessages[newMessages.length - 1];
      if (lastMsg && lastMsg.streaming) {
        lastMsg.streaming = false;
        lastMsg.content += '\n\n[Response stopped by user]';
      }
      return newMessages;
    });
  };

  return (
    <div className="h-screen flex flex-col">
      <Header
        isOnline={isOnline}
        useOnlineMode={useOnlineMode}
        useOfflineMode={useOfflineMode}
        offlineDownloadProgress={offlineDownloadProgress}
        offlineReady={offlineReady}
      />
      <MessageList messages={messages} />
      <InputBar
        onSend={handleSendMessage}
        onStop={handleStopGeneration}
        isGenerating={isGenerating}
      />
    </div>
  );
}
