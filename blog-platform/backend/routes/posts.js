// routes/posts.js
const express = require('express');
const { body }  = require('express-validator');
const router  = express.Router();
const { protect, optionalAuth } = require('../middleware/auth');
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  getUserPosts,
  getRecentPosts,
} = require('../controllers/postController');

const postRules = [
  body('title').trim().isLength({ min: 5, max: 150 }).withMessage('Title must be 5–150 characters'),
  body('content').isLength({ min: 20 }).withMessage('Content must be at least 20 characters'),
];

// Public / optional-auth routes
router.get('/',              optionalAuth, getPosts);
router.get('/recent',        getRecentPosts);
router.get('/user/:userId',  optionalAuth, getUserPosts);
router.get('/:id',           optionalAuth, getPost);

// Protected routes
router.post('/',       protect, postRules, createPost);
router.put('/:id',     protect, updatePost);
router.delete('/:id',  protect, deletePost);
router.post('/:id/like', protect, toggleLike);

module.exports = router;
