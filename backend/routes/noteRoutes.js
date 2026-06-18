const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { getNotes, addNote, updateNote, deleteNote } = require('../controllers/noteController');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

router.get('/', authMiddleware, getNotes);
router.post('/', authMiddleware, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
], validate, addNote);
router.put('/:id', authMiddleware, updateNote);
router.delete('/:id', authMiddleware, deleteNote);

module.exports = router;
