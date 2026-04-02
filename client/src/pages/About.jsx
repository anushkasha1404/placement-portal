import { Link } from 'react-router-dom';
import '../styles/About.css';

const TEAM = [
  { name: 'Dr. R.K. Sharma',   role: 'Placement Director',      initial: 'R' },
  { name: 'Prof. Meena Gupta', role: 'Industry Relations Head',  initial: 'M' },
  { name: 'Mr. Arjun Verma',   role: 'Student Coordinator',      initial: 'A' },
  { name: 'Ms. Priya Joshi',   role: 'IT & Portal Manager',      initial: 'P' },
];

const MILESTONES = [
  { year: '2020', text: 'Placement portal launched at SKIT' },
  { year: '2021', text: '50+ companies onboarded in first year' },
  { year: '2022', text: 'Highest package crossed 10 LPA' },
  { year: '2023', text: '400+ students placed successfully' },
  { year: '2024', text: 'New recruiter portal introduced' },
  { year: '2025', text: '500+ placements, 12 LPA highest offer' },
];

export default function About() {
  return (
    <div className="about-page">

      {/* Navbar */}
      <header className="about-navbar">
        <nav className="about-nav-inner">
          <Link to="/" className="about-back">← Back to Home</Link>
          <span className="about-nav-title">About Us</span>
        </nav>
      </header>

      {/* Hero */}
      <div className="about-hero">
        <h1>About SKIT Placement Cell</h1>
        <p>Bridging the gap between talented students and leading companies since 2020</p>
      </div>

      {/* Mission */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-mission">
            <div className="about-mission-text">
              <h2>Our Mission</h2>
              <p>
                The Training and Placement Cell of SKIT is dedicated to preparing
                students for successful careers by providing them with the right
                exposure, skills, and opportunities. We work closely with industry
                partners to bring the best placement opportunities to our campus.
              </p>
              <p>
                Our placement portal is a digital bridge that connects students
                with recruiters, streamlines the application process, and gives
                the placement team full visibility and control over every drive.
              </p>
            </div>
            <div className="about-mission-stats">
              {[
                { n: '500+', l: 'Students Placed' },
                { n: '80+',  l: 'Companies' },
                { n: '12+',  l: 'LPA Highest Package' },
                { n: '95%',  l: 'Placement Rate' },
              ].map((s) => (
                <div className="about-stat" key={s.l}>
                  <div className="about-stat-n">{s.n}</div>
                  <div className="about-stat-l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-section about-section-gray">
        <div className="about-container">
          <h2 className="about-section-title">Our Journey</h2>
          <div className="about-timeline">
            {MILESTONES.map((m, i) => (
              <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`} key={m.year}>
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <div className="timeline-year">{m.year}</div>
                  <div className="timeline-text">{m.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-section">
        <div className="about-container">
          <h2 className="about-section-title">Meet The Team</h2>
          <div className="about-team-grid">
            {TEAM.map((t) => (
              <div className="team-card" key={t.name}>
                <div className="team-avatar">{t.initial}</div>
                <div className="team-name">{t.name}</div>
                <div className="team-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="about-section about-section-gray">
        <div className="about-container">
          <h2 className="about-section-title">Contact Us</h2>
          <div className="about-contact-grid">
            {[
              { icon: '📧', label: 'Email',   value: 'placement@skit.ac.in' },
              { icon: '📞', label: 'Phone',   value: '+91 98765 43210' },
              { icon: '📍', label: 'Address', value: 'SKIT Campus, Rawatpura, Jaipur, Rajasthan 302017' },
              { icon: '🕐', label: 'Hours',   value: 'Mon – Sat: 9:00 AM – 5:00 PM' },
            ].map((c) => (
              <div className="contact-card" key={c.label}>
                <div className="contact-icon">{c.icon}</div>
                <div className="contact-label">{c.label}</div>
                <div className="contact-value">{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join hundreds of students who found their dream jobs through SKIT Placement Portal</p>
        <div className="about-cta-btns">
          <Link to="/student-register" className="cta-btn-primary">Register as Student</Link>
          <Link to="/recruiter-login"  className="cta-btn-outline">Recruiter Login</Link>
        </div>
      </section>

      <div className="about-footer">
        © {new Date().getFullYear()} SKIT Placement Portal ·{' '}
        <Link to="/">Home</Link> · <Link to="/jobs">Jobs</Link> ·{' '}
        <Link to="/feedback">Feedback</Link>
      </div>
    </div>
  );
}