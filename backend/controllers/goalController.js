const { pool } = require('../config/db');

// GET /api/goals
const getGoals = async (req, res, next) => {
  try {
    const [goals] = await pool.query(
      'SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, data: { goals } });
  } catch (err) {
    next(err);
  }
};

// POST /api/goals
const addGoal = async (req, res, next) => {
  try {
    const { title, description, target, category = 'problems', deadline } = req.body;

    const [result] = await pool.query(
      'INSERT INTO goals (user_id, title, description, target, category, deadline) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, title, description, target, category, deadline || null]
    );

    const [goal] = await pool.query('SELECT * FROM goals WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Goal created!', data: { goal: goal[0] } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/goals/:id
const updateGoal = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, target, completed, is_achieved, deadline } = req.body;

    const [existing] = await pool.query('SELECT id FROM goals WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Goal not found.' });

    const achieved = completed >= target ? 1 : (is_achieved ? 1 : 0);
    await pool.query(
      'UPDATE goals SET title = ?, description = ?, target = ?, completed = ?, is_achieved = ?, deadline = ? WHERE id = ?',
      [title, description, target, completed, achieved, deadline || null, id]
    );

    const [updated] = await pool.query('SELECT * FROM goals WHERE id = ?', [id]);
    res.json({ success: true, message: 'Goal updated!', data: { goal: updated[0] } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/goals/:id
const deleteGoal = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT id FROM goals WHERE id = ? AND user_id = ?', [id, req.user.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Goal not found.' });
    await pool.query('DELETE FROM goals WHERE id = ?', [id]);
    res.json({ success: true, message: 'Goal deleted.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getGoals, addGoal, updateGoal, deleteGoal };
