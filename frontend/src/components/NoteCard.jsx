import { useState } from 'react';
import NoteForm from './NoteForm.jsx';

function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function NoteCard({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleUpdate(data) {
    await onUpdate(note.id, data);
    setEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${note.title}"?`)) return;
    setDeleting(true);
    try {
      await onDelete(note.id);
    } catch (err) {
      window.alert(err.message);
      setDeleting(false);
    }
  }

  if (editing) {
    return (
      <div className="rounded-lg border border-black bg-white p-4">
        <NoteForm
          initialNote={note}
          submitLabel="Save"
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <article className="flex flex-col rounded-lg border border-neutral-200 bg-white p-4">
      <h3 className="break-words font-semibold text-black">{note.title}</h3>
      {note.content && (
        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-700">
          {note.content}
        </p>
      )}
      <div className="mt-4 flex items-center justify-between gap-2 pt-2">
        <span className="text-xs text-neutral-500">Updated {formatDate(note.updated_at)}</span>
        <div className="flex gap-3 text-sm font-medium">
          <button onClick={() => setEditing(true)} className="text-neutral-600 hover:text-black">
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-neutral-600 hover:text-black disabled:text-neutral-300"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
