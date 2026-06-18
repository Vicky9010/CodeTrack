const { pool } = require('../config/db');

// GET /api/notes
const getNotes = async (req, res, next) => {
  try {
    const { topic, search } = req.query;
    let query = 'SELECT * FROM notes WHERE user_id = ?';
    const params = [req.user.id];

    if (topic) { query += ' AND topic = ?'; params.push(topic); }
    if (search) { query += ' AND (title LIKE ? OR description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }

    query += ' ORDER BY updated_at DESC';
    const [notes] = await pool.query(query, params);
    res.json({ success: true, data: { notes } });
  } catch (err) {
    next(err);
  }
};

// POST /api/notes
const addNote = async (req, res, next) => {
  try {
    const { title, description, topic = 'other' } = req.body;

    const [result] = await pool.query(
      'INSERT INTO notes (user_id, title, description, topic) VALUES (?, ?, ?, ?)',
      [req.user.id, title, description, topic]
    );

    const [note] = await pool.query('SELECT * FROM notes WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Note saved!', data: { note: note[0] } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/notes/:id
const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, topic } = req.body;

    const [existing] = await pool.query('SELECT id FROM notes WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Note not found.' });

    await pool.query('UPDATE notes SET title = ?, description = ?, topic = ? WHERE id = ?', [title, description, topic, id]);
    const [updated] = await pool.query('SELECT * FROM notes WHERE id = ?', [id]);
    res.json({ success: true, message: 'Note updated!', data: { note: updated[0] } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/notes/:id
const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT id FROM notes WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Note not found.' });
    await pool.query('DELETE FROM notes WHERE id = ?', [id]);
    res.json({ success: true, message: 'Note deleted.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotes, addNote, updateNote, deleteNote };
