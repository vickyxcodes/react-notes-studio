import { NOTES_STORAGE_KEY } from "./constants";

function isValidNote(note) {
  return (
    typeof note?.id === "string" &&
    typeof note?.text === "string" &&
    typeof note?.createdAt === "string"
  );
}

export function loadNotes() {
  try {
    const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);

    if (!savedNotes) {
      return [];
    }

    const parsedNotes = JSON.parse(savedNotes);
    return Array.isArray(parsedNotes) ? parsedNotes.filter(isValidNote) : [];
  } catch {
    return [];
  }
}

export function saveNotes(notes) {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage can fail in private browsing or quota-limited environments.
  }
}
