import pool from '../config/db.js';

const Note = {
  async findAllByUser(userId) {
    const [rows] = await pool.query(
      'SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC, id DESC',
      [userId]
    );
    return rows;
  },

  async findByIdForUser(id, userId) {
    const [rows] = await pool.query('SELECT * FROM notes WHERE id = ? AND user_id = ?', [
      id,
      userId,
    ]);
    return rows[0] || null;
  },

  async create(userId, title, content) {
    const [result] = await pool.query(
      'INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)',
      [userId, title, content]
    );
    return this.findByIdForUser(result.insertId, userId);
  },

  async update(id, userId, title, content) {
    const [result] = await pool.query(
      'UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?',
      [title, content, id, userId]
    );
    if (result.affectedRows === 0) return null;
    return this.findByIdForUser(id, userId);
  },

  async remove(id, userId) {
    const [result] = await pool.query('DELETE FROM notes WHERE id = ? AND user_id = ?', [
      id,
      userId,
    ]);
    return result.affectedRows > 0;
  },
};

export default Note;
