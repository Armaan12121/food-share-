import mongoose from 'mongoose';
import Member from './models/Member.js';
import FoodPost from './models/FoodPost.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodshare-ct2';

const developers = [
  {
    name: 'Armaan H',
    role: 'Lead Developer',
    email: 'armaan@example.com',
    contact: 'RA2312704010024',
    additionalDetails: 'Team leader for CT2 Project'
  },
  {
    name: 'Pragadeeshwaran',
    role: 'Frontend Specialized',
    email: 'prag@example.com',
    contact: 'RA2312704010065',
    additionalDetails: 'UI/UX Lead'
  },
  {
    name: 'Devanandan Deepu',
    role: 'Backend Specialist',
    email: 'dev@example.com',
    contact: 'RA2312704010054',
    additionalDetails: 'Database Architect'
  }
];

const samplePosts = [
  {
    foodName: 'Fresh Sandwiches',
    quantity: '25 pieces',
    location: 'Sunrise Café, MG Road',
    expiryTime: new Date(Date.now() + 86400000).toISOString(),
    description: 'Assorted vegetarian sandwiches.',
    donor: 'Sunrise Café',
    status: 'available'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Seed Members
    await Member.deleteMany({});
    await Member.insertMany(developers);
    console.log('Seeded 3 Team Members.');

    // Seed Food Posts
    await FoodPost.deleteMany({});
    await FoodPost.insertMany(samplePosts);
    console.log('Seeded 1 Sample Food Post.');

    console.log('Seeding complete! Please refresh MongoDB Compass.');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
