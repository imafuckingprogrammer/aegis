import { formatBytes, formatPercent } from '../utils/formatters';

export default function LoadingScreen({ progress, error, onSkipAI }) {
  const { percent, text } = progress;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Failed to Load AI Model
          </h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => window.location.reload()}
              className="bg-emergency-red text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
            {onSkipAI && (
              <button
                onClick={onSkipAI}
                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                Continue with Verified Content Only
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        {/* Icon */}
        <div className="text-center mb-6">
          <div className="text-7xl mb-4 animate-pulse">🚨</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Emergency AI Assistant
          </h1>
          <p className="text-gray-600">
            {percent >= 100
              ? 'Almost ready...'
              : percent === 0 && text?.includes('fetch params')
                ? 'Connecting to model server... (This can take 1-2 minutes)'
                : 'Downloading AI model...'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emergency-red to-orange-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${Math.min(percent, 100)}%` }}
            />
          </div>
          <div className="mt-2 text-center">
            <span className="text-2xl font-bold text-emergency-red">
              {formatPercent(percent)}
            </span>
          </div>
        </div>

        {/* Status Text */}
        {text && (
          <p className="text-sm text-gray-500 text-center mb-4">
            {text}
          </p>
        )}

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900 mb-4">
          <p className="font-medium mb-1">One-time setup</p>
          <p className="text-blue-700 mb-2">
            The AI model is being downloaded and will be cached in your browser.
            After this initial setup, the assistant will work completely offline.
          </p>
          {percent === 0 && text?.includes('fetch params') && (
            <p className="text-amber-700 font-medium mt-2 text-xs">
              ⏳ Connecting to server... This initial connection can take 1-2 minutes. Please be patient.
            </p>
          )}
        </div>

        {/* Skip AI button (shown if loading takes too long) */}
        {onSkipAI && percent === 0 && (
          <button
            onClick={onSkipAI}
            className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
          >
            Taking too long? Continue with Verified Content Only
          </button>
        )}
      </div>
    </div>
  );
}
