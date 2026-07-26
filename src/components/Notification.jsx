export default function Notification({ type = 'success', message, onClose }) {
  if (!message) return null;

  return (
    <div
      className={`notification notification-${type}`}
      role="alert"
      aria-live="assertive"
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="notification-close"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      )}
    </div>
  );
}
