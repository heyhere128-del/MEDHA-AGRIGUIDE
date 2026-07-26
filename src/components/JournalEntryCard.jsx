import { formatDate } from '../utils/formatDate';

export default function JournalEntryCard({ entry, onDelete }) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${entry.title}"? This action cannot be undone.`
    );
    if (confirmed) onDelete(entry.id);
  };

  return (
    <article className="journal-entry-card">
      <div className="journal-entry-header">
        <h3>{entry.title}</h3>
        <span className="journal-category-badge">{entry.category}</span>
      </div>
      <div className="journal-entry-meta">
        <span>
          <strong>Date:</strong> {formatDate(entry.date)}
        </span>
        <span>
          <strong>Crop:</strong> {entry.crop}
        </span>
      </div>
      <p className="journal-entry-notes">{entry.notes}</p>
      <button
        type="button"
        className="btn btn-sm btn-danger"
        onClick={handleDelete}
        aria-label={`Delete journal entry: ${entry.title}`}
      >
        Delete Entry
      </button>
    </article>
  );
}
