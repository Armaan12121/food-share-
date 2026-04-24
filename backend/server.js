import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import membersRouter from './routes/members.js';
import postsRouter from './routes/posts.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded images
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use('/uploads', express.static(uploadsDir));

// Connect to MongoDB
const MONGODB_URI = 'mongodb://127.0.0.1:27017/foodshare-ct2';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected to:', MONGODB_URI))
  .catch((err) => console.log('MongoDB connection error:', err));

// Routes
app.use('/members', membersRouter);
app.use('/api/members', membersRouter);
app.use('/api/posts', postsRouter);

app.get('/', (req, res) => {
  res.send('Food Share / Team Member API backend is running!');
});

app.get('/api/debug', async (req, res) => {
  try {
    const collections = await mongoose.connection.db.listCollections().toArray();
    const memberCount = await mongoose.connection.db.collection('members').countDocuments();
    const postCount = await mongoose.connection.db.collection('foodposts').countDocuments();
    res.json({
      mongodb_uri: MONGODB_URI,
      database: mongoose.connection.db.databaseName,
      collections: collections.map(c => c.name),
      memberCount,
      postCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
