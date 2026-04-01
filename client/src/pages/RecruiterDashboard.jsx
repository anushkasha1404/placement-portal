import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/RecruiterDashboard.css";

// Mock student data (later comes from backend API)
const MOCK_STUDENTS = [
  { id: 7,  name: "Anushka Sharma",   roll: "24ESKCA028", dept: "CSE-AI", cgpa: "8.5" },
  { id: 8,  name: "Manish Sharma",    roll: "24",         dept: "BA-LLB", cgpa: "7.7" },
  { id: 9,  name: "Aahana Choudhary", roll: "24ESKCA003", dept: "AI",     cgpa: "9.2" },
  { id: 10, name: "Ashu Choudhary",   roll: "24ESKCA003", dept: "AI",     cgpa: "9.2" },
];

function ucfirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }

function StatusBadge({ status }) {
  return <span className={`badge-pill badge-${status}`}>{ucfirst(status)}</span>;
}

export default function RecruiterDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [recruiter, setRecruiter] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [toast, setToast] = useState("");

  // Job form state
  const [jobForm, setJobForm] = useState({
    role: "", package: "", branches: "", cgpa: "",
    location: "", deadline: "", type: "Full Time",
    openings: "", skills: "", desc: "", process: "",
  });

  // Interview form state
  const [ivForm, setIvForm] = useState({
    candidate: "", job: "", date: "", time: "",
    mode: "Online (Google Meet)", round: "Aptitude Test", notes: "",
  });

  // Drive form state
  const [driveForm, setDriveForm] = useState({
    date: "", venue: "", regDeadline: "", openings: "",
    process: "", instructions: "",
  });

  // ── Load data on mount ──
  useEffect(() => {
    const saved = localStorage.getItem("current_recruiter");
    if (!saved) { navigate("/recruiter/login"); return; }
    const rec = JSON.parse(saved);
    setRecruiter(rec);
    loadJobs(rec.id);
    loadInterviews();
  }, [navigate]);

  useEffect(() => {
    if (recruiter) loadApplications();
  }, [jobs, recruiter]);

  function loadJobs(recruiterId) {
    const all = JSON.parse(localStorage.getItem("recruiter_jobs") || "[]");
    setJobs(all.filter((j) => j.recruiterId === recruiterId));
  }

  function loadApplications() {
    const all = JSON.parse(localStorage.getItem("student_applications") || "[]");
    const myJobIds = jobs.map((j) => j.id);
    // Real apps + mock demo apps if jobs exist
    const realApps = all.filter((a) => myJobIds.includes(a.jobId));
    const mockApps = jobs.length > 0 ? [
      { id: 901, studentId: 7,  jobId: jobs[0]?.id, role: jobs[0]?.role, appliedOn: "01/08/2025", status: "pending" },
      { id: 902, studentId: 9,  jobId: jobs[0]?.id, role: jobs[0]?.role, appliedOn: "02/08/2025", status: "pending" },
      { id: 903, studentId: 10, jobId: jobs[0]?.id, role: jobs[0]?.role, appliedOn: "03/08/2025", status: "approved" },
    ] : [];
    // Merge, avoid duplicates
    const merged = [...mockApps, ...realApps.filter(
      (a) => !mockApps.find((m) => m.id === a.id)
    )];
    setApplications(merged);
  }

  function loadInterviews() {
    setInterviews(JSON.parse(localStorage.getItem("interviews") || "[]"));
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleLogout() {
    localStorage.removeItem("current_recruiter");
    navigate("/recruiter/login");
  }

  // ── Post Job ──
  function handlePostJob(e) {
    e.preventDefault();
    const newJob = {
      id: Date.now(),
      recruiterId: recruiter.id,
      company: recruiter.company,
      ...jobForm,
      postedOn: new Date().toLocaleDateString(),
    };
    const all = JSON.parse(localStorage.getItem("recruiter_jobs") || "[]");
    const updated = [...all, newJob];
    localStorage.setItem("recruiter_jobs", JSON.stringify(updated));
    setJobs((prev) => [...prev, newJob]);
    setJobForm({ role: "", package: "", branches: "", cgpa: "", location: "", deadline: "", type: "Full Time", openings: "", skills: "", desc: "", process: "" });
    showToast("Job posted successfully!");
    setActiveTab("myJobs");
  }

  // ── Delete Job ──
  function deleteJob(id) {
    if (!window.confirm("Remove this job posting?")) return;
    const all = JSON.parse(localStorage.getItem("recruiter_jobs") || "[]");
    const updated = all.filter((j) => j.id !== id);
    localStorage.setItem("recruiter_jobs", JSON.stringify(updated));
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showToast("Job removed.");
  }

  // ── Update Application Status ──
  function updateStatus(appId, status) {
    const all = JSON.parse(localStorage.getItem("student_applications") || "[]");
    const idx = all.findIndex((a) => a.id === appId);
    if (idx > -1) {
      all[idx].status = status;
      localStorage.setItem("student_applications", JSON.stringify(all));
    }
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status } : a))
    );
    showToast(`Status updated to ${ucfirst(status)}`);
  }

  // ── Schedule Interview ──
  function handleSchedule(e) {
    e.preventDefault();
    const newIv = { id: Date.now(), ...ivForm };
    const updated = [...interviews, newIv];
    localStorage.setItem("interviews", JSON.stringify(updated));
    setInterviews(updated);
    setIvForm({ candidate: "", job: "", date: "", time: "", mode: "Online (Google Meet)", round: "Aptitude Test", notes: "" });
    showToast(`Interview scheduled for ${newIv.candidate}!`);
  }

  // ── Save Drive Info ──
  function handleDriveSave(e) {
    e.preventDefault();
    showToast("Campus drive information saved!");
  }

  if (!recruiter) return null;

  const initials = (recruiter.company || "R").substring(0, 2).toUpperCase();
  const pending     = applications.filter((a) => a.status === "pending");
  const shortlisted = applications.filter((a) => a.status === "approved");

  // ── Nav items ──
  const navMain = [
    { id: "overview", icon: "◉", label: "Overview" },
    { id: "profile",  icon: "◎", label: "Company Profile" },
  ];
  const navJobs = [
    { id: "postJob", icon: "+", label: "Post a Job" },
    { id: "myJobs", icon: "≡", label: "My Job Postings", badge: jobs.length },
  ];
  const navApps = [
    { id: "applicants",  icon: "◎", label: "Students Applied", badge: applications.length },
    { id: "shortlisted", icon: "✓", label: "Shortlisted",      badge: shortlisted.length },
    { id: "schedule",    icon: "◫", label: "Interview Schedule" },
  ];
  const navDrive = [
    { id: "drive", icon: "⚑", label: "Campus Drive Info" },
  ];

  return (
    <div className="dash-layout">
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-row">
            <div className="brand-icon">🏢</div>
            <div>
              <div className="brand-name">Recruiter Hub</div>
              <div className="brand-sub">SKIT Placement Portal</div>
            </div>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{recruiter.company}</div>
              <div className="user-role">{recruiter.designation || "HR"}</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Main</div>
          {navMain.map((n) => (
            <NavItem key={n.id} item={n} active={activeTab === n.id}
              onClick={() => setActiveTab(n.id)} />
          ))}

          <div className="nav-section-label">Jobs</div>
          {navJobs.map((n) => (
            <NavItem key={n.id} item={n} active={activeTab === n.id}
              onClick={() => setActiveTab(n.id)} />
          ))}

          <div className="nav-section-label">Applications</div>
          {navApps.map((n) => (
            <NavItem key={n.id} item={n} active={activeTab === n.id}
              onClick={() => setActiveTab(n.id)} />
          ))}

          <div className="nav-section-label">Drive</div>
          {navDrive.map((n) => (
            <NavItem key={n.id} item={n} active={activeTab === n.id}
              onClick={() => setActiveTab(n.id)} />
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
              <h2>Welcome, {recruiter.company}!</h2>
              <p>Manage your job postings and review applicants.</p>
            </div>
            <div className="stats-row">
              <StatCard icon="⬡" color="teal"   number={jobs.length}          label="Jobs Posted" />
              <StatCard icon="◎" color="blue"   number={applications.length}   label="Total Applicants" />
              <StatCard icon="◷" color="amber"  number={pending.length}        label="Pending Review" />
              <StatCard icon="✓" color="green"  number={shortlisted.length}    label="Shortlisted" />
            </div>
            <div className="two-col">
              <div className="card">
                <div className="card-title">Recent Applications</div>
                {applications.length === 0 ? (
                  <div className="empty-msg">No applications yet.</div>
                ) : (
                  applications.slice(0, 4).map((a) => {
                    const s = MOCK_STUDENTS.find((st) => st.id === a.studentId) || { name: "Student", dept: "—" };
                    return (
                      <div key={a.id} className="recent-app-row">
                        <div>
                          <div className="ra-name">{s.name}</div>
                          <div className="ra-role">{a.role || "—"}</div>
                        </div>
                        <StatusBadge status={a.status} />
                      </div>
                    );
                  })
                )}
              </div>
              <div className="card">
                <div className="card-title">Quick Stats</div>
                <div className="quick-stats">
                  <div className="qs-row"><span>Total jobs active</span><strong>{jobs.length}</strong></div>
                  <div className="qs-row"><span>Total applicants</span><strong>{applications.length}</strong></div>
                  <div className="qs-row"><span>Shortlisted</span><strong>{shortlisted.length}</strong></div>
                  <div className="qs-row"><span>Dismissed</span><strong>{applications.filter((a) => a.status === "dismissed").length}</strong></div>
                  <div className="qs-row"><span>Pending review</span><strong>{pending.length}</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── COMPANY PROFILE ── */}
        {activeTab === "profile" && (
          <div>
            <div className="page-header">
              <h2>Company Profile</h2>
              <p>Your registered company details visible to students.</p>
            </div>
            <div className="card">
              <div className="card-title">Company Information</div>
              <div className="profile-grid">
                <ProfileField label="Company Name"  value={recruiter.company} />
                <ProfileField label="Industry"      value={recruiter.industry} />
                <ProfileField label="Website"       value={recruiter.website} />
                <ProfileField label="Location"      value={recruiter.location} />
                <ProfileField label="Registered On" value={recruiter.registeredAt} />
                <ProfileField label="About"         value={recruiter.about} />
              </div>
            </div>
            <div className="card">
              <div className="card-title">HR Contact</div>
              <div className="profile-grid">
                <ProfileField label="HR Name"     value={recruiter.hrName} />
                <ProfileField label="Designation" value={recruiter.designation} />
                <ProfileField label="Email"       value={recruiter.email} />
                <ProfileField label="Phone"       value={recruiter.phone} />
              </div>
            </div>
          </div>
        )}

        {/* ── POST JOB ── */}
        {activeTab === "postJob" && (
          <div>
            <div className="page-header">
              <h2>Post a New Job</h2>
              <p>Fill in the details and publish a job opening for SKIT students.</p>
            </div>
            <div className="card">
              <form onSubmit={handlePostJob}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Role / Designation <span className="req">*</span></label>
                    <input type="text" placeholder="Software Engineer" required
                      value={jobForm.role} onChange={(e) => setJobForm((p) => ({ ...p, role: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Package (LPA) <span className="req">*</span></label>
                    <input type="text" placeholder="6 LPA" required
                      value={jobForm.package} onChange={(e) => setJobForm((p) => ({ ...p, package: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Eligible Branches</label>
                    <input type="text" placeholder="CSE, ECE, IT or All Branches"
                      value={jobForm.branches} onChange={(e) => setJobForm((p) => ({ ...p, branches: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Minimum CGPA</label>
                    <input type="number" step="0.1" placeholder="7.0"
                      value={jobForm.cgpa} onChange={(e) => setJobForm((p) => ({ ...p, cgpa: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Location</label>
                    <input type="text" placeholder="Bengaluru / Remote / Pan India"
                      value={jobForm.location} onChange={(e) => setJobForm((p) => ({ ...p, location: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Application Deadline <span className="req">*</span></label>
                    <input type="date" required
                      value={jobForm.deadline} onChange={(e) => setJobForm((p) => ({ ...p, deadline: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Type</label>
                    <select value={jobForm.type} onChange={(e) => setJobForm((p) => ({ ...p, type: e.target.value }))}>
                      <option>Full Time</option>
                      <option>Internship</option>
                      <option>Part Time</option>
                      <option>Contract</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Number of Openings</label>
                    <input type="number" placeholder="10"
                      value={jobForm.openings} onChange={(e) => setJobForm((p) => ({ ...p, openings: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Skills Required</label>
                  <input type="text" placeholder="Python, SQL, React..."
                    value={jobForm.skills} onChange={(e) => setJobForm((p) => ({ ...p, skills: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Job Description <span className="req">*</span></label>
                  <textarea rows={4} placeholder="Describe the role and responsibilities..." required
                    value={jobForm.desc} onChange={(e) => setJobForm((p) => ({ ...p, desc: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Interview Process</label>
                  <textarea rows={2} placeholder="Online test → Technical interview → HR round"
                    value={jobForm.process} onChange={(e) => setJobForm((p) => ({ ...p, process: e.target.value }))} />
                </div>
                <button type="submit" className="btn-post">
                  ✈ &nbsp;Publish Job
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ── MY JOBS ── */}
        {activeTab === "myJobs" && (
          <div>
            <div className="page-header">
              <h2>My Job Postings</h2>
              <p>All jobs you have posted. Students can see and apply to these.</p>
            </div>
            {jobs.length === 0 ? (
              <div className="card empty-card">
                No jobs posted yet.{" "}
                <span className="link-btn" onClick={() => setActiveTab("postJob")}>
                  Post your first job →
                </span>
              </div>
            ) : (
              jobs.map((j) => (
                <div key={j.id} className="posted-job">
                  <div className="pj-info">
                    <div className="pj-company">{recruiter.company}</div>
                    <div className="pj-role">{j.role}</div>
                    <div className="pj-meta">
                      <span>₹ {j.package}</span>
                      <span>👥 {j.branches || "All Branches"}</span>
                      <span>📍 {j.location || "—"}</span>
                      <span>📅 {j.deadline}</span>
                      <span>💼 {j.type}</span>
                    </div>
                    {j.desc && <div className="pj-desc">{j.desc}</div>}
                  </div>
                  <button className="btn-delete" onClick={() => deleteJob(j.id)}>
                    🗑 Remove
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── APPLICANTS ── */}
        {activeTab === "applicants" && (
          <div>
            <div className="page-header">
              <h2>Students Applied</h2>
              <p>Review all applicants and update their status.</p>
            </div>
            <div className="card table-card">
              <table className="app-table">
                <thead>
                  <tr>
                    <th>Student</th><th>Roll No</th><th>Dept</th>
                    <th>CGPA</th><th>Job Applied</th><th>Applied On</th>
                    <th>Status</th><th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 ? (
                    <tr><td colSpan={8} className="empty-cell">No applicants yet.</td></tr>
                  ) : (
                    applications.map((a) => {
                      const s = MOCK_STUDENTS.find((st) => st.id === a.studentId) || { name: "Student", roll: "—", dept: "—", cgpa: "—" };
                      return (
                        <tr key={a.id}>
                          <td className="td-bold">{s.name}</td>
                          <td>{s.roll}</td>
                          <td>{s.dept}</td>
                          <td>{s.cgpa}</td>
                          <td>{a.role || "—"}</td>
                          <td>{a.appliedOn || "—"}</td>
                          <td><StatusBadge status={a.status} /></td>
                          <td>
                            <button className="btn-sm-approve"
                              onClick={() => updateStatus(a.id, "approved")}>Approve</button>
                            <button className="btn-sm-dismiss"
                              onClick={() => updateStatus(a.id, "dismissed")}>Dismiss</button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── SHORTLISTED ── */}
        {activeTab === "shortlisted" && (
          <div>
            <div className="page-header">
              <h2>Shortlisted Candidates</h2>
              <p>Students you have approved for further rounds.</p>
            </div>
            <div className="card table-card">
              <table className="app-table">
                <thead>
                  <tr>
                    <th>Student</th><th>Department</th>
                    <th>CGPA</th><th>Job</th><th>Applied On</th>
                  </tr>
                </thead>
                <tbody>
                  {shortlisted.length === 0 ? (
                    <tr><td colSpan={5} className="empty-cell">No shortlisted candidates yet.</td></tr>
                  ) : (
                    shortlisted.map((a) => {
                      const s = MOCK_STUDENTS.find((st) => st.id === a.studentId) || { name: "Student", dept: "—", cgpa: "—" };
                      return (
                        <tr key={a.id}>
                          <td className="td-bold">{s.name}</td>
                          <td>{s.dept}</td>
                          <td>{s.cgpa}</td>
                          <td>{a.role || "—"}</td>
                          <td>{a.appliedOn || "—"}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── INTERVIEW SCHEDULE ── */}
        {activeTab === "schedule" && (
          <div>
            <div className="page-header">
              <h2>Schedule Interview</h2>
              <p>Set up interview slots for shortlisted candidates.</p>
            </div>
            <div className="card">
              <div className="card-title">New Interview</div>
              <form onSubmit={handleSchedule}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Candidate Name <span className="req">*</span></label>
                    <input type="text" placeholder="Student name" required
                      value={ivForm.candidate} onChange={(e) => setIvForm((p) => ({ ...p, candidate: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Job Role</label>
                    <input type="text" placeholder="Software Engineer"
                      value={ivForm.job} onChange={(e) => setIvForm((p) => ({ ...p, job: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Interview Date <span className="req">*</span></label>
                    <input type="date" required
                      value={ivForm.date} onChange={(e) => setIvForm((p) => ({ ...p, date: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Interview Time</label>
                    <input type="time"
                      value={ivForm.time} onChange={(e) => setIvForm((p) => ({ ...p, time: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Mode</label>
                    <select value={ivForm.mode} onChange={(e) => setIvForm((p) => ({ ...p, mode: e.target.value }))}>
                      <option>Online (Google Meet)</option>
                      <option>Online (Zoom)</option>
                      <option>Offline (Campus)</option>
                      <option>Phone Call</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Round</label>
                    <select value={ivForm.round} onChange={(e) => setIvForm((p) => ({ ...p, round: e.target.value }))}>
                      <option>Aptitude Test</option>
                      <option>Technical Round 1</option>
                      <option>Technical Round 2</option>
                      <option>HR Round</option>
                      <option>Final Round</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Instructions / Meeting Link</label>
                  <textarea rows={2} placeholder="Meeting link, venue, documents to carry..."
                    value={ivForm.notes} onChange={(e) => setIvForm((p) => ({ ...p, notes: e.target.value }))} />
                </div>
                <button type="submit" className="btn-post">
                  📅 &nbsp;Schedule Interview
                </button>
              </form>
            </div>

            {/* Scheduled list */}
            <div className="card">
              <div className="card-title">Scheduled Interviews</div>
              {interviews.length === 0 ? (
                <div className="empty-msg">No interviews scheduled yet.</div>
              ) : (
                interviews.map((iv) => (
                  <div key={iv.id} className="iv-row">
                    <div>
                      <div className="iv-name">{iv.candidate} — {iv.round}</div>
                      <div className="iv-meta">{iv.date} {iv.time} · {iv.mode} · {iv.job}</div>
                    </div>
                    <StatusBadge status="pending" />
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ── CAMPUS DRIVE ── */}
        {activeTab === "drive" && (
          <div>
            <div className="page-header">
              <h2>Campus Drive Information</h2>
              <p>Details about your upcoming campus recruitment drive at SKIT.</p>
            </div>
            <div className="card">
              <form onSubmit={handleDriveSave}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Drive Date</label>
                    <input type="date" value={driveForm.date}
                      onChange={(e) => setDriveForm((p) => ({ ...p, date: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Venue</label>
                    <input type="text" placeholder="Seminar Hall, Block A, SKIT"
                      value={driveForm.venue} onChange={(e) => setDriveForm((p) => ({ ...p, venue: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Registration Deadline</label>
                    <input type="date" value={driveForm.regDeadline}
                      onChange={(e) => setDriveForm((p) => ({ ...p, regDeadline: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Expected Openings</label>
                    <input type="number" placeholder="50" value={driveForm.openings}
                      onChange={(e) => setDriveForm((p) => ({ ...p, openings: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Selection Process</label>
                  <textarea rows={2} placeholder="Round 1: Aptitude → Round 2: Coding → Round 3: HR"
                    value={driveForm.process} onChange={(e) => setDriveForm((p) => ({ ...p, process: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>Special Instructions for Students</label>
                  <textarea rows={2} placeholder="Carry 2 copies of resume, ID proof, formal dress..."
                    value={driveForm.instructions} onChange={(e) => setDriveForm((p) => ({ ...p, instructions: e.target.value }))} />
                </div>
                <button type="submit" className="btn-post">
                  💾 &nbsp;Save Drive Info
                </button>
              </form>
            </div>
          </div>
        )}

      </main>

      {/* ── TOAST ── */}
      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}

// ── Small components ──
function NavItem({ item, active, onClick }) {
  return (
    <div className={`nav-item ${active ? "active" : ""}`} onClick={onClick}>
      <span className="nav-icon">{item.icon}</span>
      {item.label}
      {item.badge > 0 && <span className="badge-count">{item.badge}</span>}
    </div>
  );
}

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
