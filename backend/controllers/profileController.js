const { pool } = require('../config/db');

// GET /api/profiles
const getProfiles = async (req, res, next) => {
  try {
    const [profiles] = await pool.query(
      'SELECT * FROM coding_profiles WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, data: { profiles } });
  } catch (err) {
    next(err);
  }
};

// POST /api/profiles
const addProfile = async (req, res, next) => {
  try {
    const { platform, username, profile_url, problems_solved = 0, rating = 0, contests_participated = 0 } = req.body;

    const [existing] = await pool.query(
      'SELECT id FROM coding_profiles WHERE user_id = ? AND platform = ?',
      [req.user.id, platform]
    );
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: `${platform} profile already added.` });
    }

    const [result] = await pool.query(
      'INSERT INTO coding_profiles (user_id, platform, username, profile_url, problems_solved, rating, contests_participated) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, platform, username, profile_url, problems_solved, rating, contests_participated]
    );

    const [profile] = await pool.query('SELECT * FROM coding_profiles WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Profile added!', data: { profile: profile[0] } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/profiles/:id
const updateProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { username, profile_url, problems_solved, rating, contests_participated } = req.body;

    const [existing] = await pool.query(
      'SELECT id FROM coding_profiles WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Profile not found.' });
    }

    await pool.query(
      'UPDATE coding_profiles SET username = ?, profile_url = ?, problems_solved = ?, rating = ?, contests_participated = ? WHERE id = ?',
      [username, profile_url, problems_solved, rating, contests_participated, id]
    );

    const [updated] = await pool.query('SELECT * FROM coding_profiles WHERE id = ?', [id]);
    res.json({ success: true, message: 'Profile updated!', data: { profile: updated[0] } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/profiles/:id
const deleteProfile = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [existing] = await pool.query(
      'SELECT id FROM coding_profiles WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Profile not found.' });
    }

    await pool.query('DELETE FROM coding_profiles WHERE id = ?', [id]);
    res.json({ success: true, message: 'Profile deleted.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfiles, addProfile, updateProfile, deleteProfile };
