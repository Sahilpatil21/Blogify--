const express = require('express');
const router = express.Router();
const { addComment } = require('../controllers/commentController');
const { isAuthenticated } = require('../controllers/AuthController');

router.post('/comments/add', isAuthenticated, addComment);

module.exports = router;
