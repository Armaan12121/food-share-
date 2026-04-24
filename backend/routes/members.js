import express from 'express';
import multer from 'multer';
import path from 'path';
import Member from '../models/Member.js';

const router = express.Router();

// Multer storage configuration for Image Upload (as per CT2)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// @route   POST /members
// @desc    Add a new team member / donor with an image
// CT2 requirement: "Send form data to the backend using Axios POST request", "Save uploaded image to the uploads/ folder"
router.post('/', upload.single('profileImage'), async (req, res) => {
  try {
    const { name, role, email, contact, additionalDetails } = req.body;
    let profileImage = '';

    if (req.file) {
      profileImage = req.file.filename;
    }

    const newMember = new Member({
      name,
      role,
      email,
      contact,
      additionalDetails,
      profileImage
    });

    const savedMember = await newMember.save();
    res.status(201).json(savedMember);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add member' });
  }
});

// @route   GET /members
// @desc    Fetch all team members
// CT2 requirement: "Fetch all members from the backend using Axios GET request"
router.get('/', async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.status(200).json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch members' });
  }
});

// @route   GET /members/:id
// @desc    Fetch specific member details
// CT2 requirement: "GET /members/:id"
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const member = await Member.findById(id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(200).json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch member details' });
  }
});

export default router;
