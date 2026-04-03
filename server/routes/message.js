const router  = require('express').Router();
const jwt     = require('jsonwebtoken');
const Message = require('../models/Message');

// ── Admin auth middleware ──────────────────────────────────────
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
    req.admin = decoded;
    next();
  } catch { res.status(401).json({ msg: 'Token invalid' }); }
};

// ── User auth middleware ───────────────────────────────────────
const userAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ msg: 'Token invalid' }); }
};

// ── POST /api/messages (admin sends message) ──────────────────
router.post('/', adminAuth, async (req, res) => {
  try {
    const { to, recipientId, recipientModel, subject, body } = req.body;
    if (!subject || !body) return res.status(400).json({ msg: 'Subject and body required' });
    const msg = await Message.create({ to, recipientId, recipientModel, subject, body });
    res.status(201).json({ msg: 'Message sent!', data: msg });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── GET /api/messages/admin (admin sees all sent messages) ────
router.get('/admin', adminAuth, async (req, res) => {
  try {
    const msgs = await Message.find().sort({ createdAt: -1 });
    res.json(msgs);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── DELETE /api/messages/:id (admin deletes message) ─────────
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── GET /api/messages/my (student or recruiter gets their messages) ──
router.get('/my', userAuth, async (req, res) => {
  try {
    const { id, role } = req.user;
    const msgs = await Message.find({
      $or: [
        { to: 'all' },
        { to: role === 'student' ? 'students' : 'recruiters' },
        { to: 'individual', recipientId: id },
      ]
    }).sort({ createdAt: -1 });
    res.json(msgs);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ── PATCH /api/messages/:id/read ──────────────────────────────
router.patch('/:id/read', userAuth, async (req, res) => {
  try {
    await Message.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ msg: 'Marked read' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;