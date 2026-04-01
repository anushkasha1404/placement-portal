const router = require('express').Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Student = require('../models/Student');
const Application = require('../models/Application');

// ── GET /api/student/profile ──
router.get('/profile', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password');
    if (!student) return res.status(404).json({ msg: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── PUT /api/student/profile ──
router.put('/profile', auth, upload.single('resume'), async (req, res) => {
  try {
    const updates = { ...req.body };

    // If new resume uploaded, save filename
    if (req.file) updates.resume = req.file.filename;

    // Don't allow password update through this route
    delete updates.password;
    delete updates.email;
    delete updates.status;

    const updated = await Student.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true }
    ).select('-password');

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── GET /api/student/applications ── (student sees own applications)
router.get('/applications', auth, async (req, res) => {
  try {
    const apps = await Application.find({ studentId: req.user.id })
      .populate('jobId', 'company role package location deadline jobType')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;