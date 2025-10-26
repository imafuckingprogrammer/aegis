import { useState, useCallback } from 'react';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

/**
 * Hook to interact with Gemini API for online mode
 */
export function useGemini(apiKey) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Generate response from Gemini with structured output
   * @param {string} userMessage - User's question
   * @param {string} verifiedContext - Relevant verified content to include
   * @param {Function} onChunk - Callback for streaming (if available)
   */
  const generateResponse = useCallback(async (userMessage, verifiedContext = '', onChunk) => {
    if (!apiKey) {
      throw new Error('Gemini API key not configured');
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Build the prompt with structured output format
      const systemPrompt = `You are an emergency response AI assistant. Provide clear, actionable guidance for emergency situations.

${verifiedContext ? `**Verified Information (use this as reference):**\n${verifiedContext}\n\n` : ''}

**Output Format (JSON):**
{
  "summary": "Brief 1-sentence summary",
  "immediateActions": ["Critical action 1", "Critical action 2"],
  "whatToDo": ["Detailed step 1", "Detailed step 2", "Detailed step 3"],
  "whatNotToDo": ["Avoid this 1", "Avoid this 2"],
  "guidance": "Additional context and important notes",
  "callEmergency": true/false (if 911 should be called)
}

Respond ONLY with valid JSON. Be concise but comprehensive.`;

      const requestBody = {
        contents: [{
          parts: [{
            text: `${systemPrompt}\n\n**User Question:** ${userMessage}`
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 2048,
          topK: 40,
          topP: 0.95,
        }
      };

      const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Gemini API request failed');
      }

      const data = await response.json();
      const textContent = data.candidates[0]?.content?.parts[0]?.text || '';

      setIsGenerating(false);

      // Try to parse JSON response
      try {
        // Extract JSON from potential markdown code blocks
        let jsonText = textContent;
        const jsonMatch = textContent.match(/```json\s*([\s\S]*?)\s*```/);
        if (jsonMatch) {
          jsonText = jsonMatch[1];
        } else {
          // Try to find raw JSON
          const rawJsonMatch = textContent.match(/\{[\s\S]*\}/);
          if (rawJsonMatch) {
            jsonText = rawJsonMatch[0];
          }
        }

        const structured = JSON.parse(jsonText);
        return { structured, raw: textContent };
      } catch (parseError) {
        // If JSON parsing fails, return as plain text
        console.warn('Failed to parse structured response:', parseError);
        return { structured: null, raw: textContent };
      }

    } catch (err) {
      console.error('Gemini API error:', err);
      setError(err.message);
      setIsGenerating(false);
      throw err;
    }
  }, [apiKey]);

  return {
    generateResponse,
    isGenerating,
    error,
  };
}
