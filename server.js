import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let posts = [
  {
    id: '1',
    platform: 'LinkedIn',
    postUrl: 'https://linkedin.com/posts/example',
    content: 'Excited to announce our Q3 results! Growth is looking strong.',
    likes: 540,
    comments: 85,
    shares: 120,
    views: 12500,
  }
];

// API Endpoints

// GET /api/posts - Retrieve all posts
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

// POST /api/posts - Create a new post
app.post('/api/posts', (req, res) => {
  const { platform, postUrl, content, likes, comments, shares, views } = req.body;

  // Basic validation
  if (!platform || !content) {
    return res.status(400).json({ error: 'Platform and Content are required.' });
  }

  const newPost = {
    id: Date.now().toString(), // Simple ID generation
    platform,
    postUrl: postUrl || '',
    content,
    likes: Number(likes) || 0,
    comments: Number(comments) || 0,
    shares: Number(shares) || 0,
    views: Number(views) || 0,
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
