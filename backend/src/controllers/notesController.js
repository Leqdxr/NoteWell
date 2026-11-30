import Note from '../models/Note.js';

function readNote(body) {
  const title = typeof body?.title === 'string' ? body.title.trim() : '';
  const content = typeof body?.content === 'string' ? body.content : '';
  return { title, content };
}

function validate({ title }) {
  if (!title) return 'Title is required';
  if (title.length > 255) return 'Title must be 255 characters or fewer';
  return null;
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function listNotes(req, res) {
  const notes = await Note.findAllByUser(req.user.id);
  res.json(notes);
}

export async function createNote(req, res) {
  const data = readNote(req.body);
  const error = validate(data);
  if (error) return res.status(400).json({ message: error });

  const note = await Note.create(req.user.id, data.title, data.content);
  res.status(201).json(note);
}

export async function updateNote(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(404).json({ message: 'Note not found' });

  const data = readNote(req.body);
  const error = validate(data);
  if (error) return res.status(400).json({ message: error });

  const note = await Note.update(id, req.user.id, data.title, data.content);
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
}

export async function deleteNote(req, res) {
  const id = parseId(req.params.id);
  if (!id || !(await Note.remove(id, req.user.id))) {
    return res.status(404).json({ message: 'Note not found' });
  }
  res.status(204).end();
}
