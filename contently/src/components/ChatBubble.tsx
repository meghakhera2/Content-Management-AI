'use client';

import { MessageCircle } from 'lucide-react';

export default function ChatBubble() {
  return (
    <button
      className="chat-bubble"
      onClick={() => {
        // TODO: Integrate with chat support system
        console.log('Chat support clicked');
      }}
      aria-label="Open chat support"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
