# Bloc-Notes

A simple note-taking web app built with React and Vite. It lets you create, edit, preview, and delete notes using Markdown, with automatic persistence in the browser's localStorage.

## Features
- Create multiple notes and switch between them
- Edit title and content with a Markdown editor
- Live Markdown preview
- Automatic save to localStorage
- Delete notes (auto-creates a new one if you delete the last note)

## Tech Stack
- React
- Vite
- Showdown (Markdown to HTML)

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Install
```bash
npm install
```

### Run in Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure
```
bloc-notes/
  public/
  src/
    components/
    App.jsx
    main.jsx
```

## Notes
- Data is stored in `localStorage` under the key `blocNotes_v2`.
- Markdown is rendered via `dangerouslySetInnerHTML` after conversion with Showdown.

## License
This project is for personal/educational use.
