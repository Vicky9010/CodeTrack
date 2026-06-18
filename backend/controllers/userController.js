const { pool } = require('../config/db');

// GET /api/users/profile
const getProfile = async (req, res, next) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, profile_image, bio, experience_level, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (users.length === 0) return res.status(404).json({ success: false, message: 'User not found.' });
    res.json({ success: true, data: { user: users[0] } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, experience_level, profile_image } = req.body;

    await pool.query(
      'UPDATE users SET name = ?, bio = ?, experience_level = ?, profile_image = ? WHERE id = ?',
      [name, bio, experience_level, profile_image, req.user.id]
    );

    const [updated] = await pool.query(
      'SELECT id, name, email, profile_image, bio, experience_level, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    res.json({ success: true, message: 'Profile updated successfully!', data: { user: updated[0] } });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/stats
const getStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [profiles] = await pool.query(
      'SELECT SUM(problems_solved) as total_problems, SUM(contests_participated) as total_contests FROM coding_profiles WHERE user_id = ?',
      [userId]
    );

    const [goalStats] = await pool.query(
      'SELECT COUNT(*) as total_goals, SUM(is_achieved) as achieved_goals FROM goals WHERE user_id = ?',
      [userId]
    );

    const [noteStats] = await pool.query(
      'SELECT COUNT(*) as total_notes FROM notes WHERE user_id = ?',
      [userId]
    );

    res.json({
      success: true,
      data: {
        total_problems: profiles[0].total_problems || 0,
        total_contests: profiles[0].total_contests || 0,
        total_goals: goalStats[0].total_goals || 0,
        achieved_goals: goalStats[0].achieved_goals || 0,
        total_notes: noteStats[0].total_notes || 0,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile, getStats };
