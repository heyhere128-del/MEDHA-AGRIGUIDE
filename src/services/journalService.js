import { getItem, setItem } from './storageService';
import { STORAGE_KEYS } from '../data/crops';

function getJournalEntries() {
  return getItem(STORAGE_KEYS.JOURNAL, []);
}

export function getAllJournalEntries() {
  return getJournalEntries().sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

export function getRecentJournalEntries(limit = 5) {
  return getAllJournalEntries().slice(0, limit);
}

export function getJournalEntryCount() {
  return getJournalEntries().length;
}

export function addJournalEntry(entry) {
  const entries = getJournalEntries();
  const newEntry = {
    id: crypto.randomUUID(),
    title: entry.title.trim(),
    date: entry.date,
    crop: entry.crop,
    category: entry.category,
    notes: entry.notes.trim(),
    createdAt: new Date().toISOString(),
  };
  entries.unshift(newEntry);
  setItem(STORAGE_KEYS.JOURNAL, entries);
  return newEntry;
}

export function deleteJournalEntry(id) {
  const entries = getJournalEntries().filter((e) => e.id !== id);
  setItem(STORAGE_KEYS.JOURNAL, entries);
  return true;
}
