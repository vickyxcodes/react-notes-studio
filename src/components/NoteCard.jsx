import { formatNoteDate } from "../utils/notes";

export function NoteCard({ note, onDeleteNote }) {
  return (
    <li className="note-card">
      <div>
        <p>{note.text}</p>
        <time dateTime={note.createdAt}>{formatNoteDate(note.createdAt)}</time>
      </div>

      <button
        className="delete-btn"
        type="button"
        onClick={() => onDeleteNote(note.id)}
        aria-label={`Delete note: ${note.text}`}
      >
        Delete
      </button>
    </li>
  );
}
