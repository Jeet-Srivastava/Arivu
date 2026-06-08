import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import InputArea from './components/InputArea';
import TypingIndicator from './components/TypingIndicator';
import { sendChatMessage } from './services/api';
import useSpeechToText from './hooks/useSpeechToText';
import { fetchPexelsImage } from './services/pexels';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    isRecording,
    transcript,
    setTranscript,
    startRecording,
    stopRecording,
    speechSupported,
  } = useSpeechToText();
  
  const messagesEndRef = useRef(null);

  // Update input text when voice transcript is generated
  useEffect(() => {
    if (transcript) {
      setInputValue(transcript);
      setTranscript(''); // Clear hook copy so user can edit in textfield
    }
  }, [transcript, setTranscript]);

  // Auto scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle message submission
  const handleSendMessage = async (customQuery = '') => {
    const query = (customQuery || inputValue).trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: Date.now() + '-user',
      sender: 'user',
      text: query,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send query to FastAPI backend
      const response = await sendChatMessage(query);

      // Media routing logic based on categories
      let image = null;
      const mediaCategories = ['person', 'place', 'object', 'tutorial'];
      if (mediaCategories.includes(response.category) && response.mediaQuery) {
        image = await fetchPexelsImage(response.mediaQuery);
      }

      // Append assistant message
      const assistantMsg = {
        id: Date.now() + '-assistant',
        sender: 'assistant',
        text: response.answer,
        category: response.category,
        image: image,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Failed to get answer:', error);
      
      const errorMsg = {
        id: Date.now() + '-assistant',
        sender: 'assistant',
        text: 'Sorry, I encountered an issue connecting to the brain. Please try again.',
        category: 'general',
        image: null,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle microphone recording state
  const handleToggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const welcomeSuggestions = [
    { title: 'Who is Narendra Modi?', desc: 'Asks about a person', query: 'Who is Narendra Modi?' },
    { title: 'Describe Kyoto, Japan', desc: 'Asks about a place', query: 'Describe Kyoto, Japan' },
    { title: 'How does an engine work?', desc: 'Asks about an object', query: 'How does an engine work?' },
    { title: 'Bubble sort tutorial', desc: 'Asks for a tutorial guide', query: 'Write a quick bubble sort tutorial' },
  ];

  return (
    <div className="app-container">
      {/* Brand Header */}
      <header className="app-header">
        <div className="app-brand">
          <div className="brand-logo-container">
            <Sparkles size={20} color="#fff" />
          </div>
          <span className="brand-name">Arivu AI</span>
        </div>
        <div className="brand-status">
          <span className="status-dot"></span>
          <span>Assistant Online</span>
        </div>
      </header>

      {/* Main Messages Window */}
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-screen">
            <div className="welcome-logo">
              <Sparkles size={36} color="#fff" />
            </div>
            <h1 className="welcome-title">I am Arivu, your AI assistant</h1>
            <p className="welcome-subtitle">
              Ask me about people, places, objects, coding problems, or anything else. I will classify your query and fetch matching media!
            </p>
            <div className="welcome-suggestions">
              {welcomeSuggestions.map((sug, i) => (
                <div
                  key={i}
                  className="suggestion-card"
                  onClick={() => handleSendMessage(sug.query)}
                >
                  <div className="suggestion-card-title">{sug.title}</div>
                  <div className="suggestion-card-desc">{sug.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))
        )}
        
        {/* Loading/Typing Indicator */}
        {isLoading && <TypingIndicator />}
        
        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Composer Panel */}
      <InputArea
        value={inputValue}
        onChange={setInputValue}
        onSubmit={() => handleSendMessage()}
        isRecording={isRecording}
        onToggleRecording={handleToggleRecording}
        isLoading={isLoading}
        speechSupported={speechSupported}
      />
    </div>
  );
}
