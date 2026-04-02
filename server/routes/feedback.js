const router   = require('express').Router();
const Feedback = require('../models/Feedback');

// GET all approved feedbacks (for home page ticker)
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ approved: true })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST new feedback (anyone can submit)
router.post('/', async (req, res) => {
  try {
    const { name, email, role, message, rating } = req.body;
    if (!name || !message) {
      return res.status(400).json({ msg: 'Name and message are required' });
    }
    const fb = await Feedback.create({ name, email, role, message, rating });
    res.status(201).json({ msg: 'Feedback submitted successfully!', fb });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;