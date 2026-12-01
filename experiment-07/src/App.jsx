import { useEffect, useState } from "react";

const STORAGE_KEY = "exp07_react_notes";

const INITIAL_NOTES = [
  {
    id: "note-1",
    title: "React Hooks Refresher",
    content: "useState manages component state while useEffect synchronizes with localStorage.",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "note-2",
    title: "Lab Checklist",
    content: "Verify view, add, update, and delete flows work seamlessly without page reloads.",
    updatedAt: "2026-12-01T11:00:00.000Z",
  },
];

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) return;

    const timestamp = new Date().toISOString();

    if (editingId) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingId
            ? { ...note, title: cleanTitle, content: cleanContent, updatedAt: timestamp }
            : note
        )
      );
      setEditingId(null);
    } else {
      setNotes((prev) => [
        {
          id: `note-${Date.now().toString(36)}`,
          title: cleanTitle,
          content: cleanContent,
          updatedAt: timestamp,
        },
        ...prev,
      ]);
    }

    setTitle("");
    setContent("");
  }

  function startEditing(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  }

  function cancelEditing() {
    setEditingId(null);
    setTitle("");
    setContent("");
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (editingId === id) cancelEditing();
  }

  const filteredNotes = notes.filter((note) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Notes SPA</h1>
          <p className="subtitle">Create, view, update, and delete notes in React.js</p>
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search notes"
        />
      </header>

      <main className="layout">
        <form className="note-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Update Note" : "Add Note"}</h2>
          <input
            type="text"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            rows="5"
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Save Changes" : "Add Note"}
            </button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={cancelEditing}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="notes-grid" aria-label="Saved notes">
          {filteredNotes.length === 0 ? (
            <p className="empty">No matching notes found.</p>
          ) : (
            filteredNotes.map((note) => (
              <article key={note.id} className="note-card">
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <div className="note-footer">
                  <span className="timestamp">
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </span>
                  <div className="card-actions">
                    <button type="button" onClick={() => startEditing(note)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => deleteNote(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
