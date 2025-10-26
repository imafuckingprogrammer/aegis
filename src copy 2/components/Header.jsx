export default function Header({ isOnline, useOnlineMode, useOfflineMode, offlineDownloadProgress, offlineReady }) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🚨</span>
        <div>
          <h1 className="text-lg font-bold text-gray-900">Emergency AI Assistant</h1>
          <p className="text-xs text-gray-500">
            {useOnlineMode && 'Smart mode • Powered by Gemini'}
            {useOfflineMode && 'Offline mode • Local AI'}
            {!useOnlineMode && !useOfflineMode && 'Standby'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Mode indicator */}
        {useOnlineMode && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            Online
          </div>
        )}

        {useOfflineMode && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            Offline
          </div>
        )}

        {/* Offline download progress (if still downloading) */}
        {!offlineReady && offlineDownloadProgress.percent > 0 && offlineDownloadProgress.percent < 100 && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            <div className="w-3 h-3 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
            {offlineDownloadProgress.percent.toFixed(0)}%
          </div>
        )}

        {/* Online/Offline status */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
          isOnline
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          <span className={`w-2 h-2 rounded-full ${
            isOnline ? 'bg-green-500' : 'bg-gray-500'
          }`} />
          {isOnline ? 'Connected' : 'Disconnected'}
        </div>
      </div>
    </header>
  );
}
