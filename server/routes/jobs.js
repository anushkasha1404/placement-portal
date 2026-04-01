const router = require('express').Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');
const Application = require('../models/Application');

// ── GET /api/jobs ── (all jobs — public, students see this)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── POST /api/jobs ── (recruiter posts a job)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ msg: 'Only recruiters can post jobs' });
    }
    const job = await Job.create({
      ...req.body,
      recruiterId: req.user.id,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── GET /api/jobs/my ── (recruiter sees own jobs)
router.get('/my', auth, async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── DELETE /api/jobs/:id ── (recruiter deletes own job)
router.delete('/:id', auth, async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, recruiterId: req.user.id });
    if (!job) return res.status(404).json({ msg: 'Job not found or not authorized' });
    await job.deleteOne();
    res.json({ msg: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── POST /api/jobs/:id/apply ── (student applies)
router.post('/:id/apply', auth, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ msg: 'Only students can apply' });
    }
    const existing = await Application.findOne({
      jobId: req.params.id,
      studentId: req.user.id,
    });
    if (existing) return res.status(400).json({ msg: 'Already applied' });

    const app = await Application.create({
      jobId: req.params.id,
      studentId: req.user.id,
    });
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ── GET /api/jobs/applied-ids ── (student gets list of jobIds they applied to)
router.get('/applied-ids', auth, async (req, res) => {
  try {
    const apps = await Application.find({ studentId: req.user.id }).select('jobId');
    res.json(apps.map((a) => a.jobId.toString()));
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;