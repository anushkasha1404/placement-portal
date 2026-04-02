import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import '../styles/Jobs.css';

export default function Jobs() {
  const [jobs,    setJobs]    = useState([]);
  const [search,  setSearch]  = useState('');
  const [filter,  setFilter]  = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/jobs')
      .then((r) => setJobs(r.data))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  const branches = ['All', ...new Set(jobs.map((j) => j.branches || 'All Branches'))];

  const filtered = jobs.filter((j) => {
    const matchSearch = `${j.company} ${j.role} ${j.location}`
      .toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || j.branches?.includes(filter);
    return matchSearch && matchFilter;
  });

  return (
    <div className="jobs-page">

      {/* Navbar */}
      <header className="jobs-navbar">
        <nav className="jobs-nav-inner">
          <Link to="/" className="jobs-nav-logo">← Back to Home</Link>
          <div className="jobs-nav-links">
            <Link to="/login">Student Login</Link>
            <Link to="/student-register" className="jobs-nav-btn">Register</Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <div className="jobs-hero">
        <h1>Placement Opportunities</h1>
        <p>Explore all active job openings from top companies visiting SKIT campus</p>
        <div className="jobs-search-row">
          <input
            className="jobs-search"
            placeholder="Search company, role, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Filter pills */}
      <div className="jobs-filters">
        {['All', 'Full Time', 'Internship', 'Part Time'].map((f) => (
          <button key={f}
            className={`jobs-filter-pill ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* Job cards */}
      <div className="jobs-container">
        {loading ? (
          <div className="jobs-loading">Loading jobs...</div>
        ) : filtered.length === 0 ? (
          <div className="jobs-empty">
            No jobs found. Check back soon or{' '}
            <Link to="/student-register">register</Link> to get notified.
          </div>
        ) : (
          <div className="jobs-grid">
            {filtered.map((j) => (
              <div className="job-card" key={j._id}>
                <div className="jc-company">{j.company}</div>
                <div className="jc-role">{j.role}</div>
                <div className="jc-meta">
                  {j.package  && <span>💰 {j.package}</span>}
                  {j.location && <span>📍 {j.location}</span>}
                  {j.branches && <span>🎓 {j.branches}</span>}
                  {j.deadline && <span>📅 {new Date(j.deadline).toLocaleDateString()}</span>}
                </div>
                {j.desc && <p className="jc-desc">{j.desc}</p>}
                <div className="jc-footer">
                  <span className={`jc-type ${j.jobType === 'Internship' ? 'intern' : ''}`}>
                    {j.jobType || 'Full Time'}
                  </span>
                  <Link to="/login" className="jc-apply-btn">Apply Now →</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="jobs-page-footer">
        © {new Date().getFullYear()} SKIT Placement Portal
        &nbsp;·&nbsp; <Link to="/">Home</Link>
        &nbsp;·&nbsp; <Link to="/feedback">Feedback</Link>
        &nbsp;·&nbsp; <Link to="/about">About</Link>
      </div>
    </div>
  );
}