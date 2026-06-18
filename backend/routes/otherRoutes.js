const express = require('express');
const topicRouter = express.Router();
const searchRouter = express.Router();
const { getTopics, updateTopic } = require('../controllers/topicController');
const { search } = require('../controllers/searchController');
const authMiddleware = require('../middleware/auth');

topicRouter.get('/', authMiddleware, getTopics);
topicRouter.put('/:topic', authMiddleware, updateTopic);

searchRouter.get('/', authMiddleware, search);

module.exports = { topicRouter, searchRouter };
