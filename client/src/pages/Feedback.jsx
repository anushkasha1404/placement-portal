import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api'; 
import '../styles/Feedback.css';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({
    name: '', email: '', role: 'student', message: '', rating: 5
  });
  const [alert,   setAlert]   = useState({ msg: '', type: '' });
  const [loading, setLoading] = useState(false);

  const load = () =>
    fetch('http://localhost:5000/api/feedback')
      .then((r) => r.json())
      .then((d) => setFeedbacks(Array.isArray(d) ? d : []));

  useEffect(() => { load(); }, []);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setAlert({ msg: 'Thank you! Your feedback has been submitted.', type: 'success' });
        setForm({ name: '', email: '', role: 'student', message: '', rating: 5 });
        load();
      } else {
        setAlert({ msg: data.msg || 'Submission failed', type: 'error' });
      }
    } catch {
      setAlert({ msg: 'Network error. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
      setTimeout(() => setAlert({ msg: '', type: '' }), 4000);
    }
  };

  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

  return (
    <div className="fb-page">

      {/* Navbar */}
      <header className="fb-navbar">
        <nav className="fb-nav-inner">
          <Link to="/" className="fb-back">← Back to Home</Link>
          <span className="fb-nav-title">Student Feedback</span>
        </nav>
      </header>

      {/* Hero */}
      <div className="fb-hero">
        <h1>Share Your Experience</h1>
        <p>Your feedback helps us improve the placement experience for everyone</p>
      </div>

      <div className="fb-layout">

        {/* Left — Form */}
        <div className="fb-form-box">
          <h3>Write a Review</h3>

          {alert.msg && (
            <div className={`fb-alert fb-alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="fb-row">
              <div className="fb-group">
                <label>Your Name <span className="req">*</span></label>
                <input name="name" value={form.name}
                  onChange={handleChange} placeholder="Full name" required />
              </div>
              <div className="fb-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email}
                  onChange={handleChange} placeholder="Optional" />
              </div>
            </div>

            <div className="fb-row">
              <div className="fb-group">
                <label>You are a</label>
                <select name="role" value={form.role} onChange={handleChange}>
                  <option value="student">Student</option>
                  <option value="recruiter">Recruiter</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="fb-group">
                <label>Rating <span className="req">*</span></label>
                <select name="rating" value={form.rating} onChange={handleChange}>
                  {[5,4,3,2,1].map((n) => (
                    <option key={n} value={n}>{stars(n)} ({n}/5)</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="fb-group">
              <label>Your Feedback <span className="req">*</span></label>
              <textarea name="message" value={form.message}
                onChange={handleChange} rows={5}
                placeholder="Share your experience with the placement portal..." required />
            </div>

            <button type="submit" className="fb-submit" disabled={loading}>
              {loading ? 'Submitting...' : '📤 Submit Feedback'}
            </button>
          </form>
        </div>

        {/* Right — Existing feedbacks */}
        <div className="fb-list-box">
          <h3>What Others Say ({feedbacks.length})</h3>
          {feedbacks.length === 0 ? (
            <div className="fb-empty">No feedback yet. Be the first!</div>
          ) : (
            <div className="fb-list">
              {feedbacks.map((fb) => (
                <div className="fb-item" key={fb._id}>
                  <div className="fb-item-header">
                    <div className="fb-item-avatar">
                      {fb.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="fb-item-name">{fb.name}</div>
                      <div className="fb-item-role">{fb.role}</div>
                    </div>
                    <div className="fb-item-stars">{stars(fb.rating || 5)}</div>
                  </div>
                  <p className="fb-item-msg">"{fb.message}"</p>
                  <div className="fb-item-date">
                    {new Date(fb.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      <div className="fb-footer">
        © {new Date().getFullYear()} SKIT Placement Portal ·{' '}
        <Link to="/">Home</Link> · <Link to="/jobs">Jobs</Link>
      </div>
    </div>
  );
}