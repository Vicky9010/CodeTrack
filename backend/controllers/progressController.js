const { pool } = require('../config/db');

// GET /api/progress
const getProgress = async (req, res, next) => {
  try {
    const { period = 'weekly' } = req.query;
    let dateFilter = '';
    if (period === 'weekly') dateFilter = 'AND date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)';
    else if (period === 'monthly') dateFilter = 'AND date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)';

    const [progress] = await pool.query(
      `SELECT * FROM progress WHERE user_id = ? ${dateFilter} ORDER BY date ASC`,
      [req.user.id]
    );
    res.json({ success: true, data: { progress } });
  } catch (err) {
    next(err);
  }
};

// POST /api/progress
const addProgress = async (req, res, next) => {
  try {
    const { platform = 'general', problems_solved, rating, date, notes } = req.body;
    const progressDate = date || new Date().toISOString().split('T')[0];

    const [result] = await pool.query(
      'INSERT INTO progress (user_id, platform, problems_solved, rating, date, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, platform, problems_solved, rating, progressDate, notes]
    );

    const [entry] = await pool.query('SELECT * FROM progress WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Progress logged!', data: { progress: entry[0] } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/progress/:id
const updateProgress = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { problems_solved, rating, notes } = req.body;

    const [existing] = await pool.query('SELECT id FROM progress WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Progress entry not found.' });

    await pool.query(
      'UPDATE progress SET problems_solved = ?, rating = ?, notes = ? WHERE id = ?',
      [problems_solved, rating, notes, id]
    );

    const [updated] = await pool.query('SELECT * FROM progress WHERE id = ?', [id]);
    res.json({ success: true, message: 'Progress updated!', data: { progress: updated[0] } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/progress/:id
const deleteProgress = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT id FROM progress WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Entry not found.' });
    await pool.query('DELETE FROM progress WHERE id = ?', [id]);
    res.json({ success: true, message: 'Progress entry deleted.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProgress, addProgress, updateProgress, deleteProgress };
