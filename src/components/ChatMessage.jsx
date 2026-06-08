import React from 'react';
import { Image, ExternalLink } from 'lucide-react';

/**
 * Helper to split and render text with custom code block formatting.
 */
function FormattedMessageText({ text }) {
  if (!text) return null;
  
  // Regex to split by code blocks (```lang code ```)
  const parts = text.split(/(```[\s\S]*?```)/g);
  
  return parts.map((part, idx) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const rawCode = part.slice(3, -3).trim();
      const firstLineIndex = rawCode.indexOf('\n');
      
      let language = 'code';
      let codeContent = rawCode;
      
      if (firstLineIndex !== -1) {
        const potentialLang = rawCode.substring(0, firstLineIndex).trim();
        // Standard check for valid language tag length
        if (potentialLang && potentialLang.length < 12) {
          language = potentialLang;
          codeContent = rawCode.substring(firstLineIndex + 1);
        }
      }
      
      return (
        <pre key={idx} className="code-block-container">
          <div className="code-block-header">
            <span>{language}</span>
          </div>
          <code>{codeContent}</code>
        </pre>
      );
    }
    
    // Normal text - preserve linebreaks
    return (
      <span key={idx}>
        {part.split('\n').map((line, lineIdx, arr) => (
          <React.Fragment key={lineIdx}>
            {line}
            {lineIdx < arr.length - 1 && <br />}
          </React.Fragment>
        ))}
      </span>
    );
  });
}

/**
 * ChatMessage bubble supporting avatars, media uploads/cards, and meta statistics.
 */
export default function ChatMessage({ message }) {
  const { sender, text, category, image, timestamp } = message;
  const isUser = sender === 'user';
  
  // Format message time
  const timeString = new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`message-row ${isUser ? 'user' : 'assistant'}`}>
      <div className="message-bubble">
        {/* Category tag */}
        {!isUser && category && category !== 'general' && (
          <span className="category-badge">
            {category}
          </span>
        )}
        
        {/* Message body */}
        <div className="message-content">
          <FormattedMessageText text={text} />
        </div>

        {/* Media attachments */}
        {!isUser && image && (
          <div className="media-card">
            <img 
              src={image.url} 
              alt={image.alt || 'Pexels match'} 
              className="media-image"
              loading="lazy"
            />
            <div className="media-caption">
              <span>Photo by <a href={image.photographerUrl} target="_blank" rel="noopener noreferrer">{image.photographer}</a> on Pexels</span>
              <a href={image.url} target="_blank" rel="noopener noreferrer" title="Open high-res">
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        )}

        {/* Message Meta */}
        <div className="message-meta">
          <span>{timeString}</span>
        </div>
      </div>
    </div>
  );
}
