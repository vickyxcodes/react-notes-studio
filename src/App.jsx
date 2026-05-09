import { AppHeader } from "./components/AppHeader";
import { NoteComposer } from "./components/NoteComposer";
import { NoteList } from "./components/NoteList";
import { useNotes } from "./hooks/useNotes";
import "./App.css";

function App() {
  const { notes, noteStats, addNote, deleteNote, clearNotes } = useNotes();

  return (
    <main className="app-shell">
      <AppHeader noteStats={noteStats} />

      <section className="workspace" aria-label="Notes workspace">
        <NoteComposer onAddNote={addNote} />
        <NoteList notes={notes} onDeleteNote={deleteNote} onClearNotes={clearNotes} />
      </section>
    </main>
  );
}

export default App;
