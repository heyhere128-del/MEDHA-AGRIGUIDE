import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ChatMessage from '../components/ChatMessage';
import SuggestedQuestions from '../components/SuggestedQuestions';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { SUGGESTED_QUESTIONS } from '../data/suggestedQuestions';
import { AI_DISCLAIMER } from '../data/knowledgeBase';
import {
  getAllChatHistory,
  askQuestion,
  rateMessage,
  clearChatHistory,
} from '../services/chatService';
import { getSelectedCrop } from '../services/cropService';

export default function AssistantPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    setMessages(getAllChatHistory());
    setSelectedCrop(getSelectedCrop());
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleAsk = async (question) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setInput('');
    setLoading(true);

    try {
      await askQuestion(trimmed);
      setMessages(getAllChatHistory());
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAsk(input);
  };

  const handleRate = (messageId, rating) => {
    rateMessage(messageId, rating);
    setMessages(getAllChatHistory());
  };

  const handleClear = () => {
    const confirmed = window.confirm(
      'Clear all chat history? This cannot be undone.'
    );
    if (confirmed) {
      clearChatHistory();
      setMessages([]);
    }
  };

  return (
    <div className="page assistant-page">
      <header className="page-header">
        <h1>Farming Assistant</h1>
        <p>
          Ask natural-language questions about farming. Answers come from a local agricultural
          knowledge base — no internet required.
        </p>
        {selectedCrop ? (
          <p className="assistant-crop-context">
            Context crop: <strong>{selectedCrop.name}</strong>{' '}
            <span className="text-muted">({selectedCrop.icon})</span>
          </p>
        ) : (
          <p className="assistant-crop-context assistant-crop-warning">
            No crop selected.{' '}
            <Link to="/crops">Select a crop</Link> for personalized answers.
          </p>
        )}
      </header>

      <div className="disclaimer-banner" role="note">
        <strong>Disclaimer:</strong> {AI_DISCLAIMER}
      </div>

      <div className="assistant-layout">
        <aside className="assistant-sidebar">
          <SuggestedQuestions
            questions={SUGGESTED_QUESTIONS}
            onSelect={handleAsk}
            disabled={loading}
          />
        </aside>

        <section className="chat-panel" aria-label="Chat conversation">
          <div className="chat-header">
            <h2>Conversation</h2>
            {messages.length > 0 && (
              <button type="button" className="btn btn-sm btn-outline" onClick={handleClear}>
                Clear History
              </button>
            )}
          </div>

          <div className="chat-messages" role="list">
            {messages.length === 0 && !loading && (
              <EmptyState
                icon="💬"
                title="No messages yet"
                message="Ask a farming question or choose a suggested question to get started."
              />
            )}

            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onRate={msg.role === 'assistant' ? handleRate : undefined}
              />
            ))}

            {loading && (
              <div className="chat-loading">
                <LoadingSpinner size="sm" label="Generating response..." />
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <label htmlFor="chat-input" className="sr-only">
              Ask a farming question
            </label>
            <input
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about soil, planting, irrigation, pests..."
              disabled={loading}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
