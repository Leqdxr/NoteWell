import { useEffect, useState } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../api/notesApi.js';
import NoteForm from '../components/NoteForm.jsx';
import NoteCard from '../components/NoteCard.jsx';

export default function Notes({ user, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sign out on an expired/invalid token, then pass the error on to the caller.
  function handleAuthError(err) {
    if (err.status === 401) onLogout();
    throw err;
  }

  useEffect(() => {
    getNotes()
      .then(setNotes)
      .catch((err) => {
        if (err.status === 401) onLogout();
        else setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [onLogout]);

  async function handleCreate(data) {
    const note = await createNote(data).catch(handleAuthError);
    setNotes((prev) => [note, ...prev]);
  }

  async function handleUpdate(id, data) {
    const updated = await updateNote(id, data).catch(handleAuthError);
    setNotes((prev) => [updated, ...prev.filter((n) => n.id !== id)]);
  }

  async function handleDelete(id) {
    await deleteNote(id).catch(handleAuthError);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold tracking-tight text-black">NoteWell</h1>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-neutral-500 sm:inline">{user.email}</span>
            <button
              onClick={onLogout}
              className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <section className="rounded-lg border border-neutral-200 bg-white p-5">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            New note
          </h2>
          <NoteForm onSubmit={handleCreate} />
        </section>

        <section className="mt-8">
          {loading ? (
            <p className="text-sm text-neutral-500">Loading notes…</p>
          ) : error ? (
            <p className="text-sm font-medium text-black">{error}</p>
          ) : notes.length === 0 ? (
            <p className="py-12 text-center text-sm text-neutral-500">
              No notes yet. Write your first one above.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {notes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
