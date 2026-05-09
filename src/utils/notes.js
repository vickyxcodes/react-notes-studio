import { MAX_NOTE_LENGTH } from "./constants";

export function createNote(text) {
  const cleanedText = text.trim().replace(/\s+/g, " ");

  if (!cleanedText) {
    return null;
  }

  return {
    id: crypto.randomUUID(),
    text: cleanedText.slice(0, MAX_NOTE_LENGTH),
    createdAt: new Date().toISOString(),
  };
}

export function sortNotesByNewest(notes) {
  return [...notes].sort((firstNote, secondNote) => {
    return new Date(secondNote.createdAt) - new Date(firstNote.createdAt);
  });
}

export function getNoteStats(notes) {
  const totalWords = notes.reduce((count, note) => {
    return count + note.text.split(/\s+/).filter(Boolean).length;
  }, 0);

  return {
    noteCount: notes.length,
    totalWords,
    latestNoteDate: notes[0]?.createdAt ?? null,
  };
}

export function formatNoteDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateString));
}
