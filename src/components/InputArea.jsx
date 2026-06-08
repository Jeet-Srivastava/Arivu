import React from 'react';
import { Send, Mic, MicOff } from 'lucide-react';

/**
 * Chat input panel component with support for text and voice typing.
 */
export default function InputArea({
  value,
  onChange,
  onSubmit,
  isRecording,
  onToggleRecording,
  isLoading,
  speechSupported,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (value.trim() && !isLoading) {
      onSubmit();
    }
  };

  return (
    <div className="input-panel">
      <form onSubmit={handleFormSubmit} className="input-form">
        {speechSupported && (
          <button
            type="button"
            className={`btn-icon btn-mic ${isRecording ? 'recording' : ''}`}
            onClick={onToggleRecording}
            disabled={isLoading}
            title={isRecording ? 'Stop listening' : 'Start voice input'}
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
        )}
        
        <input
          type="text"
          className="chat-input"
          placeholder={
            isRecording
              ? 'Listening... Speak now.'
              : 'Ask Arivu AI something...'
          }
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={isLoading || isRecording}
          autoFocus
        />

        <button
          type="submit"
          className="btn-icon btn-send"
          disabled={!value.trim() || isLoading || isRecording}
          title="Send message"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
