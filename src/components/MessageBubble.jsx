import { formatTime } from '../utils/formatters';
import StructuredResponse from './StructuredResponse';

export default function MessageBubble({ message }) {
  const { role, content, verified, source, timestamp, streaming, structured } = message;

  const isUser = role === 'user';
  const isVerified = verified === true;

  // If it's a structured response, render as full-width blocks
  if (structured && !isUser) {
    return (
      <div className="mb-6">
        {/* Badge for assistant messages */}
        <div className="mb-3">
          {isVerified ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-accent-green/20 text-accent-green border border-accent-green/30">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Verified - {source || 'CDC'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              AI Generated
            </span>
          )}
        </div>

        {/* Structured Response as blocks */}
        <StructuredResponse data={structured} />

        {/* Timestamp */}
        <div className="text-xs mt-3 text-slate-500">
          {formatTime(timestamp)}
        </div>
      </div>
    );
  }

  // Regular chat bubble for user messages and non-structured responses
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[85%] md:max-w-[75%] ${isUser ? 'order-1' : 'order-2'}`}>
        {/* Badge for assistant messages */}
        {!isUser && (
          <div className="mb-2">
            {isVerified ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-accent-green/20 text-accent-green border border-accent-green/30">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified - {source || 'CDC'}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                AI Generated
              </span>
            )}
          </div>
        )}

        {/* Message bubble */}
        <div
          className={`px-4 py-3 rounded-lg ${
            isUser
              ? 'bg-primary-600 text-white'
              : isVerified
              ? 'glass border border-slate-700 text-slate-200'
              : 'glass border border-slate-700 text-slate-200'
          }`}
        >
          <div className="whitespace-pre-wrap break-words text-sm">
            {renderContent(content)}
            {streaming && (
              <span className="inline-block w-1.5 h-4 bg-current ml-1 animate-pulse" />
            )}
          </div>

          {/* Timestamp */}
          <div className={`text-xs mt-2 ${
            isUser ? 'text-primary-200' : 'text-slate-500'
          }`}>
            {formatTime(timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderContent(content) {
  // Simple markdown rendering for bold text
  const parts = content.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
