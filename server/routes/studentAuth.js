const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

// ── POST /api/auth/student/register ──
router.post('/register', async (req, res) => {
  try {
    const { email, password, fname, lname, dob } = req.body;

    if (!email || !password || !fname || !lname) {
      return res.status(400).json({ msg: 'Please fill all required fields' });
    }

    const exists = await Student.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ msg: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const student = await Student.create({
      ...req.body,
      email: email.toLowerCase(),
      password: hashed,
    });

    res.status(201).json({ msg: 'Registered successfully! Please login.' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── POST /api/auth/student/login ──
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const student = await Student.findOne({ email: email.toLowerCase() });
    if (!student) return res.status(400).json({ msg: 'Invalid email or password' });

    const match = await bcrypt.compare(password, student.password);
    if (!match) return res.status(400).json({ msg: 'Invalid email or password' });

    const token = jwt.sign(
      { id: student._id, role: 'student' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Send student without password
    const { password: _, ...studentData } = student.toObject();
    res.json({ token, student: studentData });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;