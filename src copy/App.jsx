import { useState } from 'react';
import { useAI } from './hooks/useAI';
import { useOfflineStatus } from './hooks/useOfflineStatus';
import LoadingScreen from './components/LoadingScreen';
import ChatInterface from './components/ChatInterface';
import DebugPage from './debug';

function App() {
  // Check if we're in debug mode (add ?debug to URL)
  const isDebugMode = new URLSearchParams(window.location.search).get('debug') !== null;

  // Show debug page if ?debug is in URL (skip everything else)
  if (isDebugMode) {
    return <DebugPage />;
  }

  const { modelReady, downloadProgress, error, isGenerating, generateResponse } = useAI();
  const isOnline = useOfflineStatus();
  const [verifiedOnlyMode, setVerifiedOnlyMode] = useState(false);

  // Handle skip AI button
  const handleSkipAI = () => {
    console.log('Switching to verified-only mode');
    setVerifiedOnlyMode(true);
  };

  // Show loading screen while model is initializing (unless user skipped)
  if (!modelReady && !verifiedOnlyMode) {
    return <LoadingScreen progress={downloadProgress} error={error} onSkipAI={handleSkipAI} />;
  }

  // Show chat interface once model is ready OR in verified-only mode
  return (
    <ChatInterface
      isOnline={isOnline}
      generateResponse={verifiedOnlyMode ? null : generateResponse}
      isGenerating={isGenerating}
      verifiedOnlyMode={verifiedOnlyMode}
    />
  );
}

export default App;
