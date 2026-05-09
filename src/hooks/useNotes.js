import { useEffect, useMemo, useState } from "react";
import { createNote, getNoteStats, sortNotesByNewest } from "../utils/notes";
import { loadNotes, saveNotes } from "../utils/storage";

export function useNotes() {
  const [notes, setNotes] = useState(() => sortNotesByNewest(loadNotes()));

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const noteStats = useMemo(() => getNoteStats(notes), [notes]);

  const addNote = (text) => {
    const note = createNote(text);

    if (!note) {
      return false;
    }

    setNotes((currentNotes) => sortNotesByNewest([note, ...currentNotes]));
    return true;
  };

  const deleteNote = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
  };

  const clearNotes = () => {
    setNotes([]);
  };

  return {
    notes,
    noteStats,
    addNote,
    deleteNote,
    clearNotes,
  };
}
