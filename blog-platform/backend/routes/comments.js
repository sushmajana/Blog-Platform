// routes/comments.js
const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const {
  getComments,
  addComment,
  deleteComment,
  updateComment,
} = require('../controllers/commentController');

router.get('/:postId',             getComments);
router.post('/:postId',    protect, addComment);
router.delete('/:commentId', protect, deleteComment);
router.put('/:commentId',  protect, updateComment);

module.exports = router;
