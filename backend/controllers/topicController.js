const { pool } = require('../config/db');

const TOPICS = ['arrays', 'strings', 'linked-list', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'math', 'other'];

// GET /api/topics
const getTopics = async (req, res, next) => {
  try {
    const [topics] = await pool.query(
      'SELECT * FROM topic_progress WHERE user_id = ? ORDER BY problems_solved DESC',
      [req.user.id]
    );

    // Return all topics, filling in defaults for missing ones
    const topicMap = {};
    topics.forEach(t => { topicMap[t.topic] = t; });

    const allTopics = TOPICS.map(topic => topicMap[topic] || {
      topic, problems_solved: 0, total_problems: 0, user_id: req.user.id
    });

    res.json({ success: true, data: { topics: allTopics } });
  } catch (err) {
    next(err);
  }
};

// PUT /api/topics/:topic
const updateTopic = async (req, res, next) => {
  try {
    const { topic } = req.params;
    const { problems_solved, total_problems } = req.body;

    if (!TOPICS.includes(topic)) {
      return res.status(400).json({ success: false, message: 'Invalid topic.' });
    }

    await pool.query(
      `INSERT INTO topic_progress (user_id, topic, problems_solved, total_problems)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE problems_solved = ?, total_problems = ?`,
      [req.user.id, topic, problems_solved, total_problems, problems_solved, total_problems]
    );

    const [updated] = await pool.query(
      'SELECT * FROM topic_progress WHERE user_id = ? AND topic = ?',
      [req.user.id, topic]
    );

    res.json({ success: true, message: 'Topic updated!', data: { topic: updated[0] } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTopics, updateTopic };
