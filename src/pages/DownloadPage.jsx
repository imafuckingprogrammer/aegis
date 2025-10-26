import { formatPercent } from '../utils/formatters';
import { useEffect, useState } from 'react';

export default function DownloadPage({ progress, error, canSkip }) {
  const { percent, text, timestamp } = progress;
  const [savedProgress, setSavedProgress] = useState(null);

  // Load saved progress on mount
  useEffect(() => {
    const saved = localStorage.getItem('aegis_download_progress');
    if (saved) {
      try {
        setSavedProgress(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
  }, []);

  // Update saved progress when it changes
  useEffect(() => {
    if (percent > 0) {
      setSavedProgress({ percent, text, timestamp });
    }
  }, [percent, text, timestamp]);

  const handleSkip = () => {
    // Remove ?download from URL to go back to main app
    window.location.href = window.location.pathname;
  };

  const handleResetDownload = async () => {
    if (!confirm('This will clear all cached model data and restart the download. Continue?')) {
      return;
    }

    try {
      console.log('=== RESETTING DOWNLOAD ===');

      // Clear localStorage progress
      localStorage.removeItem('aegis_download_progress');
      console.log('Cleared localStorage progress');

      // Clear all caches
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        console.log('Found caches:', cacheNames);

        for (const cacheName of cacheNames) {
          await caches.delete(cacheName);
          console.log('Deleted cache:', cacheName);
        }
      }

      // Clear IndexedDB (where web-llm stores model data)
      if ('indexedDB' in window) {
        const databases = await indexedDB.databases();
        console.log('Found IndexedDB databases:', databases);

        for (const db of databases) {
          if (db.name) {
            indexedDB.deleteDatabase(db.name);
            console.log('Deleted database:', db.name);
          }
        }
      }

      console.log('=== RESET COMPLETE ===');
      console.log('Reloading page to restart download...');

      // Wait a moment for deletions to complete, then reload
      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (error) {
      console.error('Error resetting download:', error);
      alert('Error resetting download: ' + error.message);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full glass border border-slate-700 rounded-lg p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-slate-100 mb-3">
            Model Download Failed
          </h1>
          <p className="text-slate-400 mb-6 text-sm">{error}</p>
          <div className="space-y-2">
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Retry Download
            </button>
            <button
              onClick={handleResetDownload}
              className="w-full bg-accent-red/20 text-accent-red border border-accent-red/30 px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent-red/30 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset & Clear All Data
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full glass border border-slate-700 rounded-lg p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-500/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-slate-100 mb-2">
            Aegis
          </h1>
          <p className="text-slate-400 text-sm">
            {percent >= 100
              ? 'Initializing model...'
              : percent === 0 && text?.includes('fetch params')
                ? 'Connecting to model server...'
                : 'Downloading offline AI model'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary-600 to-primary-400 h-full transition-all duration-300 ease-out"
              style={{ width: `${Math.min(percent, 100)}%` }}
            />
          </div>
          <div className="mt-3 text-center">
            <span className="text-2xl font-bold text-primary-500">
              {formatPercent(percent)}
            </span>
          </div>
        </div>

        {/* Status Text */}
        {text && (
          <p className="text-xs text-slate-500 text-center mb-6">
            {text}
          </p>
        )}

        {/* Info */}
        <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-4 text-sm text-slate-300">
          <p className="font-medium mb-1 text-slate-200">One-time setup</p>
          <p className="text-slate-400 text-xs leading-relaxed">
            The AI model is being downloaded and cached in your browser.
            After this initial setup, Aegis will work completely offline.
          </p>
          {percent === 0 && text?.includes('fetch params') && (
            <p className="text-amber-400 font-medium mt-3 text-xs">
              Initial connection can take 1-2 minutes. Please wait.
            </p>
          )}
        </div>

        {/* Download stats */}
        {savedProgress && (
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-xs space-y-2">
            <p className="font-medium text-slate-300">Download Information</p>
            <div className="grid grid-cols-2 gap-2 text-slate-400">
              <div>
                <span className="text-slate-500">Current:</span> {percent.toFixed(2)}%
              </div>
              <div>
                <span className="text-slate-500">Last saved:</span> {savedProgress.percent.toFixed(2)}%
              </div>
              {savedProgress.timestamp && (
                <div className="col-span-2">
                  <span className="text-slate-500">Last update:</span> {new Date(savedProgress.timestamp).toLocaleString()}
                </div>
              )}
            </div>
            <p className="text-slate-500 text-xs mt-2">
              Open browser console (F12) to see detailed download speed and progress logs.
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-4 space-y-2">
          {/* Reset download button */}
          <button
            onClick={handleResetDownload}
            className="w-full bg-accent-red/20 text-accent-red border border-accent-red/30 px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent-red/30 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset & Restart Download
          </button>

          {/* Skip button if viewing via ?download */}
          {canSkip && (
            <button
              onClick={handleSkip}
              className="w-full bg-slate-700 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors"
            >
              Back to App
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
