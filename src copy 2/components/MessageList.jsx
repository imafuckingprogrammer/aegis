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
          <div className="text-6xl mb-4">🚨</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Emergency AI Assistant
          </h2>
          <p className="text-gray-600 mb-6">
            Ask about emergency procedures, first aid, disaster preparedness, and more.
            This assistant works completely offline.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-left">
            <p className="font-semibold text-blue-900 mb-2">Try asking:</p>
            <ul className="text-blue-800 space-y-1">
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
