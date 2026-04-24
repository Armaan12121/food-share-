import express from 'express';
import FoodPost from '../models/FoodPost.js';

const router = express.Router();

// @route   GET /posts
// @desc    Fetch all food posts
router.get('/', async (req, res) => {
  try {
    const posts = await FoodPost.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// @route   POST /posts
// @desc    Create a new food post
router.post('/', async (req, res) => {
  try {
    const { foodName, quantity, location, expiryTime, description, donor } = req.body;
    
    const newPost = new FoodPost({
      foodName,
      quantity,
      location,
      expiryTime,
      description,
      donor
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add post' });
  }
});

// @route   PATCH /posts/:id
// @desc    Update post status (accept/complete)
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, acceptedBy } = req.body;

    const updatedPost = await FoodPost.findByIdAndUpdate(
      id,
      { $set: { status, acceptedBy } },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.status(200).json(updatedPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update post' });
  }
});

export default router;
