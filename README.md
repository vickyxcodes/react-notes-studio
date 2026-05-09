# React Notes Studio

A modern notes app built with React and Vite. React Notes Studio lets you quickly capture short notes, keeps them in local browser storage, and presents them in a clean responsive workspace.

## Features

- Add and delete notes
- Persist notes with `localStorage`
- Sort notes by newest first
- Show note timestamps
- Track total notes and word count
- Character limit with live remaining count
- Clear all notes action
- Empty state for first-time users
- App-level error boundary fallback
- Responsive modern UI with a polished dashboard layout

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4 import pipeline
- ESLint
- Component-focused CSS classes

## Project Structure

```text
src/
  components/
    AppHeader.jsx
    EmptyState.jsx
    ErrorBoundary.jsx
    NoteCard.jsx
    NoteComposer.jsx
    NoteList.jsx
  hooks/
    useNotes.js
  utils/
    constants.js
    notes.js
    storage.js
  App.css
  App.jsx
  index.css
  main.jsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## App Architecture

`App.jsx` is intentionally small and only composes the main experience. State management lives in `useNotes`, note formatting and creation logic lives in `utils/notes.js`, and storage safety is isolated in `utils/storage.js`.

The UI is split into focused components so each file has one clear job:

- `AppHeader` renders branding and note stats.
- `NoteComposer` handles note input and validation state.
- `NoteList` renders the notebook panel and clear action.
- `NoteCard` renders each saved note.
- `EmptyState` handles the no-notes view.
- `ErrorBoundary` prevents render failures from blanking the whole app.

## Production Notes

- `node_modules` and `dist` are ignored by git.
- The app uses `crypto.randomUUID()` for stable note IDs.
- `localStorage` reads and writes are wrapped in `try/catch` so private browsing or quota issues do not crash the app.
- The production bundle can be verified with `npm run build`.

## Repository

Suggested repository name:

```text
react-notes-studio
```
