import { formatConfidence, formatDateTime } from '../utils/formatDate';

export default function ChatMessage({ message, onRate }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="chat-message chat-message-user" role="listitem">
        <div className="chat-bubble chat-bubble-user">
          <p>{message.content}</p>
          <time className="chat-time" dateTime={message.timestamp}>
            {formatDateTime(message.timestamp)}
          </time>
        </div>
      </div>
    );
  }

  const confidenceClass =
    message.confidence >= 0.85
      ? 'confidence-high'
      : message.confidence >= 0.6
        ? 'confidence-medium'
        : 'confidence-low';

  return (
    <div className="chat-message chat-message-assistant" role="listitem">
      <div
        className={`chat-bubble chat-bubble-assistant ${message.riskLevel === 'high' ? 'chat-bubble-risk' : ''}`}
      >
        <p>{message.content}</p>

        {message.source && (
          <p className="chat-meta">
            <strong>Source:</strong> {message.source}
          </p>
        )}

        {message.confidence != null && (
          <p className={`chat-meta chat-confidence ${confidenceClass}`}>
            <strong>Confidence:</strong> {formatConfidence(message.confidence)}
          </p>
        )}

        {message.disclaimer && (
          <p className="chat-disclaimer">{message.disclaimer}</p>
        )}

        {onRate && !message.rating && (
          <div className="chat-rating" role="group" aria-label="Rate this response">
            <span className="chat-rating-label">Was this helpful?</span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => onRate(message.id, 'helpful')}
            >
              Helpful
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => onRate(message.id, 'not-helpful')}
            >
              Not Helpful
            </button>
          </div>
        )}

        {message.rating && (
          <p className="chat-rated">
            You rated this response as{' '}
            <strong>{message.rating === 'helpful' ? 'Helpful' : 'Not Helpful'}</strong>
          </p>
        )}

        <time className="chat-time" dateTime={message.timestamp}>
          {formatDateTime(message.timestamp)}
        </time>
      </div>
    </div>
  );
}
