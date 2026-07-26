import { useState, useEffect } from 'react';
import { CROPS, ACTIVITY_CATEGORIES } from '../data/crops';
import JournalEntryCard from '../components/JournalEntryCard';
import Notification from '../components/Notification';
import EmptyState from '../components/EmptyState';
import {
  getAllJournalEntries,
  addJournalEntry,
  deleteJournalEntry,
} from '../services/journalService';
import { getSelectedCrop } from '../services/cropService';
import { validateJournalForm, hasErrors } from '../utils/validation';

const EMPTY_FORM = {
  title: '',
  date: new Date().toISOString().split('T')[0],
  crop: '',
  category: '',
  notes: '',
};

export default function JournalPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [entries, setEntries] = useState([]);
  const [notification, setNotification] = useState('');

  const loadEntries = () => setEntries(getAllJournalEntries());

  useEffect(() => {
    loadEntries();
    const selected = getSelectedCrop();
    if (selected) {
      setForm((prev) => ({ ...prev, crop: selected.name }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateJournalForm(form);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    addJournalEntry(form);
    loadEntries();
    setForm({
      ...EMPTY_FORM,
      date: new Date().toISOString().split('T')[0],
      crop: form.crop,
    });
    setErrors({});
    setNotification('Journal entry saved successfully!');
  };

  const handleDelete = (id) => {
    deleteJournalEntry(id);
    loadEntries();
    setNotification('Journal entry deleted.');
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Farm Journal</h1>
        <p>
          Record planting, watering, fertilizing, and other farm activities. All entries are
          stored locally on your device.
        </p>
      </header>

      <Notification
        type="success"
        message={notification}
        onClose={() => setNotification('')}
      />

      <div className="journal-layout">
        <section className="journal-form-section">
          <h2>New Entry</h2>
          <form onSubmit={handleSubmit} noValidate className="journal-form">
            <div className="form-group">
              <label htmlFor="title">Entry Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                aria-invalid={Boolean(errors.title)}
                placeholder="e.g. First irrigation of the season"
              />
              {errors.title && (
                <span className="form-error" role="alert">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date && (
                  <span className="form-error" role="alert">
                    {errors.date}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="crop">Crop *</label>
                <select
                  id="crop"
                  name="crop"
                  value={form.crop}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.crop)}
                >
                  <option value="">Select crop</option>
                  {CROPS.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {errors.crop && (
                  <span className="form-error" role="alert">
                    {errors.crop}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="category">Activity Category *</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                aria-invalid={Boolean(errors.category)}
              >
                <option value="">Select category</option>
                {ACTIVITY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="form-error" role="alert">
                  {errors.category}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes *</label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                value={form.notes}
                onChange={handleChange}
                aria-invalid={Boolean(errors.notes)}
                placeholder="Describe what you did, observed, or plan to do next..."
              />
              {errors.notes && (
                <span className="form-error" role="alert">
                  {errors.notes}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary">
              Save Entry
            </button>
          </form>
        </section>

        <section className="journal-entries-section">
          <h2>Recent Entries ({entries.length})</h2>

          {entries.length === 0 ? (
            <EmptyState
              icon="📓"
              title="No journal entries yet"
              message="Record your first farm activity using the form."
            />
          ) : (
            <div className="journal-entries-list">
              {entries.map((entry) => (
                <JournalEntryCard key={entry.id} entry={entry} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
