const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { getGoals, addGoal, updateGoal, deleteGoal } = require('../controllers/goalController');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

router.get('/', authMiddleware, getGoals);
router.post('/', authMiddleware, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('target').isInt({ min: 1 }).withMessage('Target must be a positive number'),
], validate, addGoal);
router.put('/:id', authMiddleware, updateGoal);
router.delete('/:id', authMiddleware, deleteGoal);

module.exports = router;
