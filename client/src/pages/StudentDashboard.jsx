import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import "../styles/StudentDashboard.css";


const DRIVES = [
  { day: "05", mon: "AUG", title: "Resume Shortlisting Deadline", sub: "Submit updated resume to T&P cell by 5 PM" },
  { day: "10", mon: "AUG", title: "TCS — National Qualifier Test", sub: "All branches · Online · Registration closes 8 Aug" },
  { day: "15", mon: "AUG", title: "Infosys — InfyTQ Recruitment", sub: "CSE, ECE · Aptitude + Coding round" },
  { day: "20", mon: "AUG", title: "Wipro Pre-Placement Talk", sub: "Seminar Hall, Block A · 10:00 AM" },
  { day: "10", mon: "SEP", title: "Wipro — Elite Recruitment", sub: "All branches · Online aptitude + interview" },
];

const MESSAGES = [
  { color: "red", text: "Resume shortlisting ends by 5th August. Submit your updated CV immediately.", time: "2 days ago" },
  { color: "blue", text: "Infosys test link will be shared via email. Check your SKIT mail regularly.", time: "4 days ago" },
  { color: "green", text: "TCS NQT registration is now open. Register before 8th August.", time: "1 week ago" },
  { color: "blue", text: "Pre-placement talk by Wipro on 20th August at 10 AM. Attendance mandatory.", time: "1 week ago" },
  { color: "red", text: "Students with backlogs are NOT eligible for on-campus drives.", time: "2 weeks ago" },
];

// ── Helpers ──
function ucfirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }

function StatusBadge({ status }) {
  return <span className={`badge-pill badge-${status}`}>{ucfirst(status)}</span>;
}

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [student, setStudent] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [toast, setToast] = useState("");
  const [resumeName, setResumeName] = useState("");

  // ── Load student from localStorage on mount ──
  useEffect(() => {
    if (!token) { navigate("/login"); return; }

    // Student profile backend se load karo
    API.get("/student/profile")
      .then(({ data }) => {
        setStudent(data);
        setResumeName(data.resume || "");
      })
      .catch(() => { logout(); navigate("/login"); });

    // Jobs backend se load karo
    API.get("/jobs")
      .then(({ data }) => setJobs(data))
      .catch(() => { });

    // Applied job IDs load karo
    API.get("/jobs/applied-ids")
      .then(({ data }) => setAppliedIds(data))
      .catch(() => { });

    // Applications load karo
    API.get("/student/applications")
      .then(({ data }) => setApplications(data))
      .catch(() => { });

  }, [token]);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  async function applyJob(job) {
    try {
      await API.post(`/jobs/${job._id}/apply`);
      setAppliedIds((prev) => [...prev, job._id]);
      showToast(`Application submitted for ${job.company}!`);
    } catch (err) {
      showToast(err.response?.data?.msg || "Apply failed.");
    }
  }

  function handleResumeUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    setResumeName(file.name);
    const updated = { ...student, resume: file.name };
    setStudent(updated);
    localStorage.setItem("current_student", JSON.stringify(updated));
    showToast("Resume updated successfully!");
  }

  const cgpa = parseFloat(student?.cgpa) || 0;
  const eligible = cgpa >= 7 && student?.resume && student?.technical;

  if (!student) return null;

  const initials = ((student.fname?.[0] || "") + (student.lname?.[0] || "")).toUpperCase();

  // ── Nav items ──
  const navMain = [
    { id: "overview", icon: "◉", label: "Overview" },
    { id: "profile", icon: "◎", label: "My Profile" },
    { id: "eligibility", icon: "✓", label: "Eligibility" },
  ];
  const navJobs = [
    { id: "jobs", icon: "⬡", label: "Apply for Jobs" },
    { id: "status", icon: "≡", label: "Job Status", badge: applications.length },
  ];
  const navCollege = [
    { id: "calendar", icon: "◫", label: "Drive Calendar" },
    { id: "messages", icon: "◌", label: "T&P Messages" },
    { id: "resume", icon: "◻", label: "My Resume" },
  ];

  return (
    <div className="dash-layout">
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-row">
            <div className="brand-icon">🎓</div>
            <div>
              <div className="brand-name">SKIT Portal</div>
              <div className="brand-sub">Placement Management</div>
            </div>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{student.fname} {student.lname}</div>
              <div className={`user-status status-${student.status}`}>
                ● {ucfirst(student.status)}
              </div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Main</div>
          {navMain.map((n) => (
            <div key={n.id}
              className={`nav-item ${activeTab === n.id ? "active" : ""}`}
              onClick={() => setActiveTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}

          <div className="nav-section-label">Jobs</div>
          {navJobs.map((n) => (
            <div key={n.id}
              className={`nav-item ${activeTab === n.id ? "active" : ""}`}
              onClick={() => setActiveTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
              {n.badge > 0 && <span className="badge-count">{n.badge}</span>}
            </div>
          ))}

          <div className="nav-section-label">College</div>
          {navCollege.map((n) => (
            <div key={n.id}
              className={`nav-item ${activeTab === n.id ? "active" : ""}`}
              onClick={() => setActiveTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            ⇥ &nbsp;Logout
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="main-content">

        {/* ── OVERVIEW ── */}
        {activeTab === "overview" && (
          <div>
            <div className="page-header">
              <h2>Welcome back, {student.fname}!</h2>
              <p>Here's your placement activity summary.</p>
            </div>
            <div className="stats-row">
              <StatCard icon="⬡" color="blue" number={jobs.length} label="Jobs Available" />
              <StatCard icon="✈" color="green" number={applications.length} label="Applied" />
              <StatCard icon="◷" color="amber" number={3} label="Drives This Month" />
              <StatCard icon="★" color="purple" number={student.cgpa || "—"} label="Your CGPA" />
            </div>
            <div className="two-col">
              <div className="card">
                <div className="card-title">◌ Latest Notifications</div>
                <ul className="msg-list">
                  {MESSAGES.slice(0, 3).map((m, i) => (
                    <li key={i} className="msg-item">
                      <span className={`msg-dot dot-${m.color}`} />
                      <div>
                        <div className="msg-text">{m.text}</div>
                        <div className="msg-time">{m.time}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <div className="card-title">◫ Upcoming Drives</div>
                <ul className="cal-list">
                  {DRIVES.slice(0, 3).map((d, i) => (
                    <li key={i} className="cal-item">
                      <div className="cal-date">
                        <div className="cal-day">{d.day}</div>
                        <div className="cal-mon">{d.mon}</div>
                      </div>
                      <div className="cal-info">
                        <div className="cal-title">{d.title}</div>
                        <div className="cal-sub">{d.sub}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ── PROFILE ── */}
        {activeTab === "profile" && (
          <div>
            <div className="page-header">
              <h2>My Profile</h2>
              <p>Your registered details as submitted to the placement cell.</p>
            </div>
            <div className="card">
              <div className="card-title">Personal Information</div>
              <div className="profile-grid">
                <ProfileField label="Full Name" value={`${student.fname} ${student.lname}`} />
                <ProfileField label="Email" value={student.email} />
                <ProfileField label="Gender" value={student.gender} />
                <ProfileField label="Date of Birth" value={student.dob} />
                <ProfileField label="Phone" value={student.phone} />
                <ProfileField label="City" value={student.city} />
                <div className="profile-field">
                  <div className="pf-label">Registration Status</div>
                  <div className="pf-value"><StatusBadge status={student.status} /></div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-title">Academic Details</div>
              <div className="profile-grid">
                <ProfileField label="Roll Number" value={student.roll} />
                <ProfileField label="Department" value={student.dept} />
                <ProfileField label="Course" value={student.course} />
                <ProfileField label="Passing Year" value={student.year} />
                <ProfileField label="CGPA" value={student.cgpa} />
              </div>
            </div>
            <div className="card">
              <div className="card-title">Skills</div>
              <div className="profile-grid">
                <ProfileField label="Technical Skills" value={student.technical} />
                <ProfileField label="Soft Skills" value={student.softskills} />
              </div>
            </div>
          </div>
        )}

        {/* ── ELIGIBILITY ── */}
        {activeTab === "eligibility" && (
          <div>
            <div className="page-header">
              <h2>Eligibility Status</h2>
              <p>Check if you meet the placement criteria.</p>
            </div>
            <div className="card">
              <div className="card-title">Placement Criteria Check</div>
              <div className="elig-grid">
                <EligItem ok={cgpa >= 7} text={`CGPA ${cgpa >= 7 ? "≥ 7.0 — Eligible" : "< 7.0 — Not eligible"}`} />
                <EligItem ok={!!student.resume} text={`Resume ${student.resume ? "Uploaded" : "Not uploaded"}`} />
                <EligItem ok={!!student.technical} text="Technical Skills added" />
                <EligItem ok={!!student.roll} text="Profile completed" />
                <EligItem ok={true} text="No active backlogs" />
                <EligItem ok={true} text="Attendance ≥ 75%" />
              </div>
              <div className={`elig-result ${eligible ? "elig-ok" : "elig-fail"}`}>
                <strong>{eligible ? "✓ You are ELIGIBLE" : "✗ Not fully eligible"}</strong>
                <span>
                  {eligible
                    ? " for placement drives. Keep your profile and resume updated."
                    : " — Please update your CGPA, upload resume, and add skills."}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── APPLY JOBS ── */}
        {activeTab === "jobs" && (
          <div>
            <div className="page-header">
              <h2>Apply for Jobs</h2>
              <p>Browse open positions and apply with one click.</p>
            </div>
            <div className="job-grid">
              {jobs.map((job) => {
                const applied = appliedIds.includes(job._id);
                return (
                  <div key={job._id} className="job-card">
                    <div className="job-company">{job.company}</div>
                    <div className="job-role">{job.role}</div>
                    <div className="job-meta">
                      <span>₹ {job.package}</span>
                      <span>👥 {job.dept}</span>
                      <span>📍 {job.location}</span>
                      <span>📅 {job.deadline}</span>
                    </div>
                    <div className="job-desc">{job.desc}</div>
                    {applied ? (
                      <button className="btn-applied" disabled>✓ Applied</button>
                    ) : (
                      <button className="btn-apply" onClick={() => applyJob(job)}>
                        Apply Now
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── JOB STATUS ── */}
        {activeTab === "status" && (
          <div>
            <div className="page-header">
              <h2>Job Application Status</h2>
              <p>Track all your submitted applications.</p>
            </div>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <table className="status-table">
                <thead>
                  <tr>
                    <th>Company</th><th>Role</th>
                    <th>Applied On</th><th>Package</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 ? (
                    <tr><td colSpan={5} className="empty-cell">No applications yet. Apply for jobs first!</td></tr>
                  ) : (
                    applications.map((a) => (
                      <tr key={a._id}>
                        <td className="td-bold">{a.jobId?.company || "—"}</td>
                        <td>{a.jobId?.role || "—"}</td>
                        <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                        <td>{a.jobId?.package || "—"}</td>
                        <td><StatusBadge status={a.status} /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── DRIVE CALENDAR ── */}
        {activeTab === "calendar" && (
          <div>
            <div className="page-header">
              <h2>Placement Drive Calendar</h2>
              <p>All upcoming campus recruitment drives.</p>
            </div>
            <div className="card">
              <ul className="cal-list">
                {DRIVES.map((d, i) => (
                  <li key={i} className="cal-item">
                    <div className="cal-date">
                      <div className="cal-day">{d.day}</div>
                      <div className="cal-mon">{d.mon}</div>
                    </div>
                    <div className="cal-info">
                      <div className="cal-title">{d.title}</div>
                      <div className="cal-sub">{d.sub}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ── MESSAGES ── */}
        {activeTab === "messages" && (
          <div>
            <div className="page-header">
              <h2>T&P Cell Messages</h2>
              <p>Official announcements from the Training & Placement cell.</p>
            </div>
            <div className="card">
              <ul className="msg-list">
                {MESSAGES.map((m, i) => (
                  <li key={i} className="msg-item">
                    <span className={`msg-dot dot-${m.color}`} />
                    <div>
                      <div className="msg-text">{m.text}</div>
                      <div className="msg-time">{m.time}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ── RESUME ── */}
        {activeTab === "resume" && (
          <div>
            <div className="page-header">
              <h2>My Resume</h2>
              <p>Manage your uploaded resume for placement applications.</p>
            </div>
            <div className="card resume-card">
              <div className="resume-icon">📄</div>
              <div className="resume-name">
                {resumeName || "No resume uploaded yet"}
              </div>
              <div className="resume-hint">PDF format, max 5MB</div>
              <label className="btn-upload">
                ↑ &nbsp;Upload / Update Resume
                <input type="file" accept=".pdf" style={{ display: "none" }}
                  onChange={handleResumeUpload} />
              </label>
            </div>
          </div>
        )}

      </main>

      {/* ── TOAST ── */}
      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}

// ── Small reusable components ──
function StatCard({ icon, color, number, label }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon icon-${color}`}>{icon}</div>
      <div className="stat-number">{number}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function ProfileField({ label, value }) {
  return (
    <div className="profile-field">
      <div className="pf-label">{label}</div>
      <div className="pf-value">{value || "—"}</div>
    </div>
  );
}

function EligItem({ ok, text }) {
  return (
    <div className="elig-item">
      <span className={ok ? "elig-ok-icon" : "elig-fail-icon"}>{ok ? "✓" : "✗"}</span>
      <span>{text}</span>
    </div>
  );
}