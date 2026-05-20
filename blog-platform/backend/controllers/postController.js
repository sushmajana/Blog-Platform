// controllers/postController.js
const { validationResult } = require('express-validator');
const Post    = require('../models/Post');
const Comment = require('../models/Comment');

// ── @route  GET /api/posts ───────────────────────────────────
//    Query params: page, limit, search, category, tag, author
exports.getPosts = async (req, res) => {
  try {
    const page     = parseInt(req.query.page)     || 1;
    const limit    = parseInt(req.query.limit)    || 9;
    const { search, category, tag, author } = req.query;

    const filter = { published: true };

    if (search) {
      filter.$text = { $search: search };
    }
    if (category) filter.category = category;
    if (tag)      filter.tags     = tag.toLowerCase();
    if (author)   filter.author   = author;

    const total = await Post.countDocuments(filter);
    const posts = await Post.find(filter)
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      posts,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        limit,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  GET /api/posts/:id ───────────────────────────────
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username avatar bio');

    if (!post || !post.published) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Increment views
    post.views += 1;
    await post.save();

    // Attach liked status for authenticated user
    const liked = req.user ? post.likes.includes(req.user._id) : false;

    res.json({ success: true, post, liked });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  POST /api/posts ──────────────────────────────────
exports.createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { title, content, excerpt, coverImage, tags, category } = req.body;
    const post = await Post.create({
      title, content, excerpt, coverImage,
      tags: tags || [],
      category: category || 'Other',
      author: req.user._id,
    });

    await post.populate('author', 'username avatar');
    res.status(201).json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  PUT /api/posts/:id ───────────────────────────────
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorised to edit this post' });
    }

    const { title, content, excerpt, coverImage, tags, category, published } = req.body;
    Object.assign(post, { title, content, excerpt, coverImage, tags, category, published });
    await post.save();
    await post.populate('author', 'username avatar');

    res.json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  DELETE /api/posts/:id ───────────────────────────
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorised to delete this post' });
    }

    await post.deleteOne();
    // Cascade: remove all comments for this post
    await Comment.deleteMany({ post: post._id });

    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  POST /api/posts/:id/like ────────────────────────
exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const userId  = req.user._id;
    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ success: true, liked: !isLiked, likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  GET /api/posts/user/:userId ─────────────────────
exports.getUserPosts = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 9;

    const filter = { author: req.params.userId };
    // If requesting own posts, include unpublished
    if (req.user && req.user._id.toString() === req.params.userId) {
      // no published filter
    } else {
      filter.published = true;
    }

    const total = await Post.countDocuments(filter);
    const posts = await Post.find(filter)
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      posts,
      pagination: { total, page, pages: Math.ceil(total / limit), limit },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── @route  GET /api/posts/recent ───────────────────────────
exports.getRecentPosts = async (req, res) => {
  try {
    const posts = await Post.find({ published: true })
      .populate('author', 'username')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();
    res.json({ success: true, posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
