export function AppHeader({ noteStats }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">
          <svg viewBox="0 0 48 48" role="img">
            <path d="M12 7h19l8 8v26H12z" />
            <path d="M31 7v10h8" />
            <path d="M18 24h13M18 31h13M18 38h9" />
          </svg>
        </span>
        <div>
          <p className="eyebrow"></p>
          <h1>Notes Studio</h1>
        </div>
      </div>

      <div className="stats-strip" aria-label="Notebook stats">
        <span>
          <strong>{noteStats.noteCount}</strong>
          Notes
        </span>
        <span>
          <strong>{noteStats.totalWords}</strong>
          Words
        </span>
      </div>
    </header>
  );
}
