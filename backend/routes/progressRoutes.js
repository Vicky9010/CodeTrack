// progressRoutes.js
const express = require('express');
const router = express.Router();
const { getProgress, addProgress, updateProgress, deleteProgress } = require('../controllers/progressController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getProgress);
router.post('/', authMiddleware, addProgress);
router.put('/:id', authMiddleware, updateProgress);
router.delete('/:id', authMiddleware, deleteProgress);

module.exports = router;
