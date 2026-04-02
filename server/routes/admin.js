const router  = require('express').Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const Student     = require('../models/Student');
const Recruiter   = require('../models/Recruiter');
const Job         = require('../models/Job');
const Application = require('../models/Application');
const Company     = require('../models/Company');

// ── Admin auth middleware ───────────────────────────────────────
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ msg: 'Token invalid' });
  }
};

// ── POST /api/admin/login ───────────────────────────────────────
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (
    email    === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { email, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    return res.json({ token, admin: { email, name: 'Admin' } });
  }
  res.status(400).json({ msg: 'Invalid credentials' });
});

// ── GET /api/admin/stats ────────────────────────────────────────
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [students, recruiters, jobs, applications, companies, placed] =
      await Promise.all([
        Student.countDocuments(),
        Recruiter.countDocuments(),
        Job.countDocuments(),
        Application.countDocuments(),
        Company.countDocuments(),
        Application.countDocuments({ status: 'approved' }),
      ]);
    res.json({ students, recruiters, jobs, applications, companies, placed });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── STUDENTS ────────────────────────────────────────────────────
router.get('/students', adminAuth, async (req, res) => {
  try {
    const students = await Student.find().select('-password').sort({ createdAt: -1 });
    res.json(students);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.delete('/students/:id', adminAuth, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Student deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.patch('/students/:id/status', adminAuth, async (req, res) => {
  try {
    // This updates the student's placement status: pending/approved/dismissed
    const { status } = req.body;
    const s = await Student.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    ).select('-password');
    res.json(s);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── RECRUITERS ──────────────────────────────────────────────────
router.get('/recruiters', adminAuth, async (req, res) => {
  try {
    const recruiters = await Recruiter.find().select('-password').sort({ createdAt: -1 });
    res.json(recruiters);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.delete('/recruiters/:id', adminAuth, async (req, res) => {
  try {
    await Recruiter.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Recruiter deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── COMPANIES ───────────────────────────────────────────────────
router.get('/companies', adminAuth, async (req, res) => {
  try {
    res.json(await Company.find().sort({ createdAt: -1 }));
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.post('/companies', adminAuth, async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.put('/companies/:id', adminAuth, async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(company);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.delete('/companies/:id', adminAuth, async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Company deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── JOBS ────────────────────────────────────────────────────────
router.get('/jobs', adminAuth, async (req, res) => {
  try {
    res.json(await Job.find().sort({ createdAt: -1 }));
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.delete('/jobs/:id', adminAuth, async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Job deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── APPLICATIONS ─────────────────────────────────────────────────
router.get('/applications', adminAuth, async (req, res) => {
  try {
    const apps = await Application.find()
      .populate('studentId', 'fname lname email cgpa dept')
      .populate('jobId', 'company role package location')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.put('/applications/:id', adminAuth, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    res.json(app);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── RESULTS (placed students) ────────────────────────────────────
router.get('/results', adminAuth, async (req, res) => {
  try {
    const results = await Application.find({ status: 'approved' })
      .populate('studentId', 'fname lname email dept cgpa')
      .populate('jobId', 'company role package location')
      .sort({ updatedAt: -1 });
    res.json(results);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;