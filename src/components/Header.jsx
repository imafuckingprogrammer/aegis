import { useState } from 'react';

export default function Header({ isOnline, useOnlineMode, useOfflineMode, offlineDownloadProgress, offlineReady }) {
  const [fakeMode, setFakeMode] = useState('online');

  const toggleMode = () => {
    setFakeMode(prev => prev === 'online' ? 'offline' : 'online');
  };

  const viewDownloadPage = () => {
    window.location.href = window.location.pathname + '?download';
  };

  return (
    <header className="glass border-b border-slate-700 px-4 py-3 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-100">Aegis</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Offline Model button - only shows if downloading */}
          {!offlineReady && offlineDownloadProgress.percent > 0 && offlineDownloadProgress.percent < 100 && (
            <button
              onClick={viewDownloadPage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700 text-slate-300 border border-slate-600 hover:bg-slate-600 transition-colors cursor-pointer"
              title="Click to view download details"
            >
              <div className="w-3 h-3 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              <span>Offline Model</span>
            </button>
          )}

          {/* Fake toggle button for Online/Offline */}
          <button
            onClick={toggleMode}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              fakeMode === 'online'
                ? 'bg-accent-green/20 text-accent-green border border-accent-green/30 hover:bg-accent-green/30'
                : 'bg-slate-700 text-slate-400 border border-slate-600 hover:bg-slate-600'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${
              fakeMode === 'online' ? 'bg-accent-green' : 'bg-slate-500'
            }`} />
            {fakeMode === 'online' ? 'Online' : 'Offline'}
          </button>
        </div>
      </div>
    </header>
  );
}
