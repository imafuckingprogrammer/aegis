import { useState, useEffect } from 'react';
import { useAI } from './hooks/useAI';
import { useGemini } from './hooks/useGemini';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import DownloadPage from './pages/DownloadPage';
import ChatInterface from './components/ChatInterface';
import DebugPage from './debug';

// Get Gemini API key from environment or localStorage
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key') || '';

function App() {
  const searchParams = new URLSearchParams(window.location.search);

  // Check if we're in debug mode (add ?debug to URL)
  const isDebugMode = searchParams.get('debug') !== null;

  // Check if we're forcing download page view (add ?download to URL)
  const forceDownloadPage = searchParams.get('download') !== null;

  // Show debug page if ?debug is in URL (skip everything else)
  if (isDebugMode) {
    return <DebugPage />;
  }

  const isOnline = useOfflineStatus();
  const [apiKey] = useState(GEMINI_API_KEY); // Use hardcoded key from env

  // Debug logging
  console.log('App State:', {
    isOnline,
    apiKey: apiKey ? 'SET' : 'NOT SET',
    apiKeyLength: apiKey?.length
  });

  // Determine if we can use online mode
  const canUseOnline = isOnline && apiKey;

  // CONDITIONALLY initialize offline model (only if we might need it)
  // But always call the hook (React rules), just don't wait for it if online
  const { modelReady: offlineReady, downloadProgress, error: offlineError, isGenerating: offlineGenerating, generateResponse: offlineGenerate } = useAI();

  // Initialize Gemini for online mode
  const { generateResponse: geminiGenerate, isGenerating: geminiGenerating, error: geminiError } = useGemini(apiKey);

  // Determine which mode to use
  const useOnlineMode = canUseOnline && !geminiError;
  const useOfflineMode = !useOnlineMode && offlineReady;

  // Show download page if:
  // 1. Forced via URL (?download)
  // 2. OR we can't use online mode AND offline isn't ready
  const shouldShowLoadingScreen = forceDownloadPage || (!canUseOnline && !offlineReady);

  if (shouldShowLoadingScreen) {
    return (
      <DownloadPage
        progress={downloadProgress}
        error={offlineError}
        canSkip={forceDownloadPage} // Allow skipping if forced via URL
      />
    );
  }

  // Show chat interface (online mode works immediately, offline model downloads in background)
  return (
    <ChatInterface
      isOnline={isOnline}
      useOnlineMode={useOnlineMode}
      useOfflineMode={useOfflineMode}
      geminiGenerate={geminiGenerate}
      offlineGenerate={offlineGenerate}
      isGenerating={useOnlineMode ? geminiGenerating : offlineGenerating}
      offlineDownloadProgress={downloadProgress}
      offlineReady={offlineReady}
    />
  );
}

export default App;
