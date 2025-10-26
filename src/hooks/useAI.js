import { useState, useEffect, useRef, useCallback } from 'react';
import * as webllm from '@mlc-ai/web-llm';

// Use Llama-3.2-1B which is more reliable
const MODEL_NAME = 'Llama-3.2-1B-Instruct-q4f16_1-MLC';

/**
 * Hook to manage AI model initialization and chat
 */
export function useAI() {
  const [modelReady, setModelReady] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState({ percent: 0, loaded: 0, total: 0 });
  const [error, setError] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const engineRef = useRef(null);

  // Initialize the AI model
  useEffect(() => {
    let mounted = true;
    let lastProgressTime = Date.now();
    let progressHistory = [];

    async function initModel() {
      try {
        console.log('=== AEGIS MODEL DOWNLOAD STARTED ===');
        console.log('Model:', MODEL_NAME);
        console.log('Time:', new Date().toISOString());

        // Load previous progress from localStorage
        const savedProgress = localStorage.getItem('aegis_download_progress');
        if (savedProgress) {
          const parsed = JSON.parse(savedProgress);
          console.log('Previous download progress found:', parsed);
        }

        // Set a timeout to show helpful message if download is taking too long
        const timeoutId = setTimeout(() => {
          if (!mounted) return;
          console.log('Download is taking longer than expected, but continuing...');
          setDownloadProgress(prev => ({
            ...prev,
            text: 'Download starting... This may take a few minutes on first load.'
          }));
        }, 5000);

        // Create engine with progress callback
        const engine = await webllm.CreateMLCEngine(MODEL_NAME, {
          initProgressCallback: (report) => {
            if (!mounted) return;

            const now = Date.now();
            const timeSinceLastUpdate = now - lastProgressTime;
            lastProgressTime = now;

            console.log('=== PROGRESS UPDATE ===');
            console.log('Report:', JSON.stringify(report, null, 2));
            console.log('Time since last update:', timeSinceLastUpdate, 'ms');

            // Handle different report formats from web-llm
            if (report.progress !== undefined) {
              const progressData = {
                percent: report.progress * 100,
                loaded: report.progress,
                total: 1,
                text: report.text || report.message || 'Loading...',
                timestamp: new Date().toISOString()
              };

              // Save to localStorage
              localStorage.setItem('aegis_download_progress', JSON.stringify(progressData));

              // Track progress history
              progressHistory.push({
                percent: progressData.percent,
                timestamp: now
              });

              // Log speed if we have history
              if (progressHistory.length > 1) {
                const lastEntry = progressHistory[progressHistory.length - 2];
                const percentChange = progressData.percent - lastEntry.percent;
                const timeChange = (now - lastEntry.timestamp) / 1000; // seconds
                const speed = percentChange / timeChange;
                console.log('Download speed:', speed.toFixed(4), '% per second');

                if (progressHistory.length > 10) {
                  const avgSpeed = (progressData.percent - progressHistory[0].percent) /
                                   ((now - progressHistory[0].timestamp) / 1000);
                  const remainingPercent = 100 - progressData.percent;
                  const estimatedSecondsRemaining = remainingPercent / avgSpeed;
                  console.log('Estimated time remaining:', (estimatedSecondsRemaining / 60).toFixed(1), 'minutes');
                }
              }

              setDownloadProgress(progressData);
              clearTimeout(timeoutId);
            } else if (report.text) {
              // If no progress number, but we have text, show it
              console.log('Status update:', report.text);
              setDownloadProgress(prev => ({
                ...prev,
                text: report.text
              }));
            }
          },
        });

        clearTimeout(timeoutId);

        if (!mounted) return;

        console.log('Model initialized successfully');
        engineRef.current = engine;
        setModelReady(true);
        setDownloadProgress({ percent: 100, loaded: 1, total: 1, text: 'Model ready!' });

      } catch (err) {
        console.error('Failed to initialize AI model:', err);
        if (mounted) {
          setError(err.message || 'Failed to load AI model. Please refresh and try again.');
        }
      }
    }

    initModel();

    return () => {
      mounted = false;
    };
  }, []);

  /**
   * Generate AI response with streaming
   * @param {Array} messages - Chat history in format [{ role: 'user'|'assistant', content: string }]
   * @param {Function} onChunk - Callback for each streamed chunk
   * @param {string} systemPrompt - Optional system prompt with injected verified content
   */
  const generateResponse = useCallback(async (messages, onChunk, systemPrompt = null) => {
    if (!engineRef.current || !modelReady) {
      throw new Error('AI model not ready');
    }

    setIsGenerating(true);

    try {
      // Build messages array with system prompt
      const fullMessages = [];

      if (systemPrompt) {
        fullMessages.push({ role: 'system', content: systemPrompt });
      } else {
        fullMessages.push({
          role: 'system',
          content: 'You are an emergency assistance AI. Provide clear, concise, and helpful guidance for emergency situations. Keep responses under 200 words. If you are uncertain, say so and recommend calling emergency services (911 in the US).'
        });
      }

      fullMessages.push(...messages);

      // Stream the response
      let fullResponse = '';

      const completion = await engineRef.current.chat.completions.create({
        messages: fullMessages,
        temperature: 0.25,
        max_tokens: 1024, // Increased from 250 to avoid cutoffs
        stream: true,
      });

      for await (const chunk of completion) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          onChunk(content, fullResponse);
        }
      }

      setIsGenerating(false);
      return fullResponse;

    } catch (err) {
      console.error('Error generating response:', err);
      setIsGenerating(false);
      throw err;
    }
  }, [modelReady]);

  /**
   * Reset conversation (if needed)
   */
  const resetConversation = useCallback(async () => {
    if (engineRef.current) {
      await engineRef.current.resetChat();
    }
  }, []);

  return {
    modelReady,
    downloadProgress,
    error,
    isGenerating,
    generateResponse,
    resetConversation
  };
}
