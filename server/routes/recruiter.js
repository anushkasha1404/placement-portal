const router = require('express').Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Recruiter = require('../models/Recruiter');
const Application = require('../models/Application');
const Job = require('../models/Job');

// ── GET /api/recruiter/profile ──
router.get('/profile', auth, async (req, res) => {
  try {
    const recruiter = await Recruiter.findById(req.user.id).select('-password');
    if (!recruiter) return res.status(404).json({ msg: 'Recruiter not found' });
    res.json(recruiter);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── PUT /api/recruiter/profile ──
router.put('/profile', auth, upload.single('logo'), async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.logo = req.file.filename;
    delete updates.password;
    delete updates.email;

    const updated = await Recruiter.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true }
    ).select('-password');

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── GET /api/recruiter/applications ── (all applicants for recruiter's jobs)
router.get('/applications', auth, async (req, res) => {
  try {
    const myJobs = await Job.find({ recruiterId: req.user.id }).select('_id');
    const jobIds = myJobs.map((j) => j._id);

    const apps = await Application.find({ jobId: { $in: jobIds } })
      .populate('studentId', '-password')
      .populate('jobId', 'company role package')
      .sort({ createdAt: -1 });

    res.json(apps);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── PUT /api/recruiter/applications/:id ── (approve or dismiss)
router.put('/applications/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'dismissed'].includes(status)) {
      return res.status(400).json({ msg: 'Invalid status' });
    }
    const app = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(app);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;