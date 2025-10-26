export default function Header({ isOnline, verifiedOnlyMode }) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🚨</span>
        <div>
          <h1 className="text-lg font-bold text-gray-900">Emergency AI Assistant</h1>
          <p className="text-xs text-gray-500">
            {verifiedOnlyMode ? 'Verified content only' : 'Offline-capable emergency guidance'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {verifiedOnlyMode && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Verified Only
          </div>
        )}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
          isOnline
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          <span className={`w-2 h-2 rounded-full ${
            isOnline ? 'bg-green-500' : 'bg-gray-500'
          }`} />
          {isOnline ? 'Online' : 'Offline'}
        </div>
      </div>
    </header>
  );
}
