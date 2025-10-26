import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

export default function MessageList({ messages }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-600 flex items-center justify-center">
            <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-slate-100 mb-3">
            Aegis
          </h2>
          <p className="text-slate-400 mb-6 text-sm">
            Ask about emergency procedures, first aid, disaster preparedness, and more.
            This assistant works completely offline.
          </p>
          <div className="glass border border-slate-700 rounded-lg p-4 text-sm text-left">
            <p className="font-medium text-slate-200 mb-3">Try asking:</p>
            <ul className="text-slate-400 space-y-2">
              <li>• "What to do during an earthquake?"</li>
              <li>• "How to perform CPR?"</li>
              <li>• "First aid for burns"</li>
              <li>• "Emergency water purification"</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 scrollbar-hide">
      <div className="max-w-3xl mx-auto">
        {messages.map((message, index) => (
          <MessageBubble key={index} message={message} />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
