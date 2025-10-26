import { useState } from 'react';
import Header from './Header';
import MessageList from './MessageList';
import InputBar from './InputBar';
import { searchVerifiedContent, formatContextForAI } from '../utils/verifiedContent';

export default function ChatInterface({ isOnline, generateResponse, isGenerating, verifiedOnlyMode }) {
  const [messages, setMessages] = useState([]);

  const handleSendMessage = async (userMessage) => {
    // Add user message
    const userMsg = {
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Search verified content
    const { match, relatedEntries } = searchVerifiedContent(userMessage);

    if (match) {
      // Return verified answer immediately
      const verifiedMsg = {
        role: 'assistant',
        content: `**${match.title}**\n\n${match.protocol}\n\n---\n\n*Source: ${match.source}*${match.url ? `\n${match.url}` : ''}`,
        verified: true,
        source: match.source,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, verifiedMsg]);
    } else if (verifiedOnlyMode || !generateResponse) {
      // If AI not available or in verified-only mode
      const noMatchMsg = {
        role: 'assistant',
        content: `I don't have verified information for that specific question. However, I can help with these emergency topics:\n\n• Earthquake, Fire, Flood, Hurricane, Tornado\n• CPR, Choking, Bleeding, Burns, Fractures\n• Heat Exhaustion, Hypothermia, Poisoning\n• Power Outage, Water Purification, Emergency Supplies\n\nPlease ask about one of these topics for verified guidance.`,
        verified: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, noMatchMsg]);
    } else {
      // No exact match - use AI with context injection
      const aiMsg = {
        role: 'assistant',
        content: '',
        verified: false,
        timestamp: new Date(),
        streaming: true,
      };
      setMessages((prev) => [...prev, aiMsg]);

      try {
        // Build system prompt with relevant verified context
        let systemPrompt = 'You are an emergency assistance AI. Provide clear, concise, and helpful guidance for emergency situations. Keep responses under 200 words. If you are uncertain, say so and recommend calling emergency services (911 in the US).';

        if (relatedEntries.length > 0) {
          const context = formatContextForAI(relatedEntries.slice(0, 2)); // Use top 2 related entries
          systemPrompt += `\n\nRelevant verified information:\n\n${context}\n\nUse this verified information to help answer the question. If the verified info doesn't fully cover the question, provide general guidance but acknowledge uncertainty.`;
        }

        // Get chat history (last 4 messages for context)
        const chatHistory = messages.slice(-4).map(msg => ({
          role: msg.role,
          content: msg.content
        }));
        chatHistory.push({ role: 'user', content: userMessage });

        // Generate AI response with streaming
        await generateResponse(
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
            verified: false,
            timestamp: new Date(),
            streaming: false,
          };
          return newMessages;
        });
      }
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <Header isOnline={isOnline} verifiedOnlyMode={verifiedOnlyMode} />
      <MessageList messages={messages} />
      <InputBar onSend={handleSendMessage} isGenerating={isGenerating} />
    </div>
  );
}
