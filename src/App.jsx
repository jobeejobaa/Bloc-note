import { useEffect, useMemo, useState, useCallback } from "react";
import "./App.css";
import MarkdownInput from "./components/MarkdownInput.jsx";
import NoteDisplay from "./components/NoteDisplay.jsx";

const STORAGE_KEY = "blocNotes_v2";

function buildDefaultNote() {
  return {
    id: crypto.randomUUID(),
    title: "Titre",
    content: "Écris ta note",
    updatedAt: Date.now(),
  };
}

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);

  // 1) Si rien en storage => 1 note par défaut + sélection sur cette note
  if (!raw) {
    const first = buildDefaultNote();
    return { notes: [first], selectedId: first.id };
  }

  // 2) Si storage existe => on essaye de le parser
  try {
    const parsed = JSON.parse(raw);

    const notes =
      Array.isArray(parsed.notes) && parsed.notes.length > 0
        ? parsed.notes
        : [buildDefaultNote()];

    const selectedId =
      typeof parsed.selectedId === "string" &&
      notes.some((n) => n.id === parsed.selectedId)
        ? parsed.selectedId
        : notes[0].id;

    return { notes, selectedId };
  } catch {
    const first = buildDefaultNote();
    return { notes: [first], selectedId: first.id };
  }
}

export default function App() {
  // ✅ On initialise une seule fois depuis le storage
  const initial = useMemo(() => loadFromStorage(), []);
  const [notes, setNotes] = useState(initial.notes);
  const [selectedId, setSelectedId] = useState(initial.selectedId);

  // ✅ Note active (toujours sûre)
  const activeNote = useMemo(() => {
    return notes.find((n) => n.id === selectedId) ?? notes[0];
  }, [notes, selectedId]);

  // ✅ Sauvegarde auto dans localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes, selectedId }));
  }, [notes, selectedId]);

  // --- Actions ---

  const selectNote = useCallback((id) => {
    setSelectedId(id);
  }, []);

  const updateActiveNote = useCallback((patch) => {
    setNotes((prevNotes) =>
      prevNotes.map((n) =>
        n.id === selectedId ? { ...n, ...patch, updatedAt: Date.now() } : n
      )
    );
  }, [selectedId]);

  const handleChangeTitle = useCallback(
    (newTitle) => updateActiveNote({ title: newTitle }),
    [updateActiveNote]
  );

  const handleChangeContent = useCallback(
    (newContent) => updateActiveNote({ content: newContent }),
    [updateActiveNote]
  );

  const handleAddNote = useCallback(() => {
    const newNote = buildDefaultNote();
    setNotes((prev) => [newNote, ...prev]);
    setSelectedId(newNote.id);
  }, []);

  const handleDelete = useCallback(() => {
    setNotes((prevNotes) => {
      // Si une seule note => on recrée une note fallback
      if (prevNotes.length === 1) {
        const fallback = buildDefaultNote();
        setSelectedId(fallback.id);
        return [fallback];
      }

      // Sinon on retire la note active
      const remaining = prevNotes.filter((n) => n.id !== selectedId);

      // On sélectionne la première note restante
      setSelectedId(remaining[0].id);
      return remaining;
    });
  }, [selectedId]);

  // ✅ Optionnel : tu peux garder un "Save" manuel, mais il ne sert plus
  function handleSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes, selectedId }));
    alert("Note sauvegardée ✅");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <button type="button" className="add-button" onClick={handleAddNote}>
          Ajouter une note
        </button>

        <div className="note-list">
          {notes.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`note-card${item.id === selectedId ? " is-active" : ""}`}
              onClick={() => selectNote(item.id)}
            >
              <div className="note-title">{item.title}</div>
              <div className="note-excerpt">
                {item.content.replace(/\n/g, " ").slice(0, 120)}
                {item.content.length > 120 ? "..." : ""}
              </div>
            </button>
          ))}
        </div>
      </aside>

      <main className="main">
        <div className="preview">
          <div className="preview-title">{activeNote.title}</div>
          <NoteDisplay markdown={activeNote.content} />
        </div>

        <div className="editor">
          <MarkdownInput
            title={activeNote.title}
            content={activeNote.content}
            onChangeTitle={handleChangeTitle}
            onChangeContent={handleChangeContent}
            onSave={handleSave}     // optionnel
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}
