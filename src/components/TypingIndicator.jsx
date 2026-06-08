import React from 'react';

/**
 * A pulsing glassmorphic loading/typing indicator component.
 */
export default function TypingIndicator() {
  return (
    <div className="message-row assistant">
      <div className="message-bubble">
        <div className="typing-container">
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
        </div>
      </div>
    </div>
  );
}
