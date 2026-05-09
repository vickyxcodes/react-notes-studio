import { EmptyState } from "./EmptyState";
import { NoteCard } from "./NoteCard";

export function NoteList({ notes, onDeleteNote, onClearNotes }) {
  return (
    <section className="notes-panel" aria-labelledby="notes-list-title">
      <div className="panel-header">
        <div className="section-heading">
          <p className="eyebrow">Notebook</p>
          <h2 id="notes-list-title">Saved notes</h2>
        </div>

        {notes.length > 0 && (
          <button className="ghost-button" type="button" onClick={onClearNotes}>
            Clear all
          </button>
        )}
      </div>

      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="notes-list">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDeleteNote={onDeleteNote} />
          ))}
        </ul>
      )}
    </section>
  );
}
