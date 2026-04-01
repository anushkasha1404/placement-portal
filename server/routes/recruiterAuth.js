const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Recruiter = require('../models/Recruiter');

// ── POST /api/auth/recruiter/register ──
router.post('/register', async (req, res) => {
  try {
    const { email, password, company, hrName } = req.body;

    if (!email || !password || !company || !hrName) {
      return res.status(400).json({ msg: 'Please fill all required fields' });
    }

    const exists = await Recruiter.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ msg: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    await Recruiter.create({
      ...req.body,
      email: email.toLowerCase(),
      password: hashed,
    });

    res.status(201).json({ msg: 'Company registered successfully! Please login.' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── POST /api/auth/recruiter/login ──
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const recruiter = await Recruiter.findOne({ email: email.toLowerCase() });
    if (!recruiter) return res.status(400).json({ msg: 'Invalid email or password' });

    const match = await bcrypt.compare(password, recruiter.password);
    if (!match) return res.status(400).json({ msg: 'Invalid email or password' });

    const token = jwt.sign(
      { id: recruiter._id, role: 'recruiter' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, ...recruiterData } = recruiter.toObject();
    res.json({ token, recruiter: recruiterData });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;