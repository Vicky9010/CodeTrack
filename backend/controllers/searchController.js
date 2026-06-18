const { pool } = require('../config/db');

// GET /api/search?q=query
const search = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Search query must be at least 2 characters.' });
    }

    const searchTerm = `%${q.trim()}%`;
    const userId = req.user.id;

    const [profiles] = await pool.query(
      'SELECT id, platform, username, profile_url FROM coding_profiles WHERE user_id = ? AND (username LIKE ? OR platform LIKE ?)',
      [userId, searchTerm, searchTerm]
    );

    const [notes] = await pool.query(
      'SELECT id, title, topic, created_at FROM notes WHERE user_id = ? AND (title LIKE ? OR description LIKE ? OR topic LIKE ?)',
      [userId, searchTerm, searchTerm, searchTerm]
    );

    const [goals] = await pool.query(
      'SELECT id, title, category, completed, target FROM goals WHERE user_id = ? AND title LIKE ?',
      [userId, searchTerm]
    );

    res.json({
      success: true,
      data: {
        query: q,
        results: {
          profiles: profiles.map(p => ({ ...p, type: 'profile' })),
          notes: notes.map(n => ({ ...n, type: 'note' })),
          goals: goals.map(g => ({ ...g, type: 'goal' })),
          total: profiles.length + notes.length + goals.length,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { search };
