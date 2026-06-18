const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { getProfiles, addProfile, updateProfile, deleteProfile } = require('../controllers/profileController');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');

router.get('/', authMiddleware, getProfiles);
router.post('/', authMiddleware, [
  body('platform').isIn(['leetcode', 'codechef', 'codeforces']).withMessage('Invalid platform'),
  body('username').trim().notEmpty().withMessage('Username is required'),
], validate, addProfile);
router.put('/:id', authMiddleware, updateProfile);
router.delete('/:id', authMiddleware, deleteProfile);

module.exports = router;
