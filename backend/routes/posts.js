import express from 'express';
import Post from '../models/Post.js';

const router = express.Router();

// GET /api/posts - Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    const formattedPosts = posts.map(post => ({
      id: post._id.toString(),
      platform: post.platform,
      postUrl: post.postUrl,
      content: post.content,
      likes: post.likes,
      comments: post.comments,
      shares: post.shares,
      views: post.views
    }));
    res.json(formattedPosts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// POST /api/posts - Create new post
router.post('/', async (req, res) => {
  try {
    const { platform, postUrl, content, likes, comments, shares, views } = req.body;

    if (!platform || !content) {
      return res.status(400).json({ error: 'Platform and content are required' });
    }

    const post = new Post({
      platform,
      postUrl: postUrl || '',
      content,
      likes: Number(likes) || 0,
      comments: Number(comments) || 0,
      shares: Number(shares) || 0,
      views: Number(views) || 0
    });

    const savedPost = await post.save();
    
    const formattedPost = {
      id: savedPost._id.toString(),
      platform: savedPost.platform,
      postUrl: savedPost.postUrl,
      content: savedPost.content,
      likes: savedPost.likes,
      comments: savedPost.comments,
      shares: savedPost.shares,
      views: savedPost.views
    };

    res.status(201).json(formattedPost);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

export default router;