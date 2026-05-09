import { useId, useState } from "react";
import { MAX_NOTE_LENGTH } from "../utils/constants";

export function NoteComposer({ onAddNote }) {
  const [text, setText] = useState("");
  const inputId = useId();
  const charactersLeft = MAX_NOTE_LENGTH - text.length;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (onAddNote(text)) {
      setText("");
    }
  };

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <div className="section-heading">
        <p className="eyebrow">Quick capture</p>
        <h2>Add a note</h2>
      </div>

      <label className="sr-only" htmlFor={inputId}>
        Note text
      </label>
      <textarea
        id={inputId}
        value={text}
        maxLength={MAX_NOTE_LENGTH}
        placeholder="Capture a thought, task, reminder, or idea..."
        onChange={(event) => setText(event.target.value)}
      />

      <div className="composer-actions">
        <span className="character-count">{charactersLeft} characters left</span>
        <button type="submit" disabled={!text.trim()}>
          Add note
        </button>
      </div>
    </form>
  );
}
