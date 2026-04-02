import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';
import logo       from '../assets/placeSys-Logo.png';
import studentImg from '../assets/student.jpeg';
import videoSrc   from '../assets/video.mp4';

const STATS = [
  { number: '500+', label: 'Students Placed' },
  { number: '80+',  label: 'Companies Visited' },
  { number: '95%',  label: 'Placement Rate' },
  { number: '12+',  label: 'LPA Highest Package' },
];

const Home = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const tickerRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/feedback')
      .then((r) => r.json())
      .then((data) => setFeedbacks(Array.isArray(data) ? data : []))
      .catch(() => setFeedbacks([]));
  }, []);

  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

  return (
    <div className="home-wrapper">

      {/* ── NAVBAR ── */}
      <header className="navbar">
        <nav className="nav-bar">
          <div className="logo">
            <img src={logo} alt="Logo" />
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </nav>
      </header>

      {/* ── HERO SECTION ── */}
      <section className="home-container">
        <div className="left-content">
          <div className="title-box animate-title">
            <h1>Placement Management<br />Portal</h1>
          </div>
          <p className="animate-text">
            A smart platform that simplifies campus placements by connecting
            students, recruiters, and placement teams in one place.
          </p>
          <p className="animate-text delay">
            Explore job opportunities, manage applications, and track
            placement progress with ease.
          </p>
          <div className="hero-btns animate-text delay2">
            <Link to="/student-register" className="btn-hero-primary">Get Started</Link>
            <Link to="/jobs"             className="btn-hero-outline">Browse Jobs</Link>
          </div>
        </div>
        <div className="right-content">
          <div className="video-box animate-video">
            <video autoPlay muted loop playsInline>
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <section className="stats-section">
        {STATS.map((s) => (
          <div className="stat-item" key={s.label}>
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── PORTAL CARDS ── */}
      <section className="portal-section">
        <Link to="/student-register" className="portal-card">
          <img src={studentImg} alt="Student" loading="lazy" />
          <div className="card-overlay">
            <h2>Student Portal</h2>
            <p>Access job opportunities, track applications, and launch your career</p>
          </div>
        </Link>
        <Link to="/recruiter-login" className="portal-card">
          <img src="https://images.unsplash.com/photo-1762330466678-45b42e02f5a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Recruiter" />
          <div className="card-overlay">
            <h2>Recruiter Portal</h2>
            <p>Post jobs, review candidates, and find the perfect talent</p>
          </div>
        </Link>
        <Link to="/admin-login" className="portal-card">
          <img src="https://images.unsplash.com/photo-1767449356630-c60094b1d1b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" alt="Admin" />
          <div className="card-overlay">
            <h2>Admin Portal</h2>
            <p>Manage placements, coordinate processes, and generate reports</p>
          </div>
        </Link>
      </section>

      {/* ── LIVE FEEDBACK TICKER ── */}
      <section className="feedback-ticker-section">
        <div className="ticker-heading">
          <span className="ticker-dot"></span>
          Live Feedback from Our Community
        </div>
        {feedbacks.length === 0 ? (
          <div className="ticker-empty">
            No feedback yet. <Link to="/feedback">Be the first to share!</Link>
          </div>
        ) : (
          <div className="ticker-wrapper">
            <div className="ticker-track" ref={tickerRef}>
              {/* duplicate for infinite scroll */}
              {[...feedbacks, ...feedbacks].map((fb, i) => (
                <div className="ticker-card" key={i}>
                  <div className="ticker-stars">{stars(fb.rating || 5)}</div>
                  <p className="ticker-msg">"{fb.message}"</p>
                  <div className="ticker-author">
                    <span className="ticker-avatar">
                      {fb.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <div className="ticker-name">{fb.name}</div>
                      <div className="ticker-role">{fb.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="ticker-cta">
          <Link to="/feedback" className="btn-feedback-cta">
            Share Your Feedback →
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="home-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src={logo} alt="Logo" className="footer-logo" />
            <p>SKIT Placement Management System — connecting students with opportunities since 2020.</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Quick Links</h4>
              <Link to="/">Home</Link>
              <Link to="/jobs">Jobs</Link>
              <Link to="/feedback">Feedback</Link>
              <Link to="/about">About Us</Link>
            </div>
            <div className="footer-col">
              <h4>Portals</h4>
              <Link to="/login">Student Login</Link>
              <Link to="/student-register">Student Register</Link>
              <Link to="/recruiter-login">Recruiter Login</Link>
              <Link to="/admin-login">Admin Login</Link>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <span>placement@skit.ac.in</span>
              <span>+91 98765 43210</span>
              <span>SKIT Campus, Jaipur</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} SKIT Placement Portal. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;