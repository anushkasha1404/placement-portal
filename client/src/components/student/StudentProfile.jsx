import { useState, useEffect } from "react";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const FIELDS_PERSONAL = [
  { key: "fname",  label: "First Name",   type: "text" },
  { key: "lname",  label: "Last Name",    type: "text" },
  { key: "email",  label: "Email",        type: "email",  readOnly: true },
  { key: "phone",  label: "Phone",        type: "tel" },
  { key: "dob",    label: "Date of Birth",type: "date" },
  { key: "gender", label: "Gender",       type: "select", options: ["Female","Male","Other"] },
  { key: "city",   label: "City",         type: "text" },
];

const FIELDS_ACADEMIC = [
  { key: "roll",       label: "Roll Number",    type: "text" },
  { key: "dept",       label: "Department",     type: "text" },
  { key: "course",     label: "Course",         type: "text" },
  { key: "year",       label: "Passing Year",   type: "number" },
  { key: "cgpa",       label: "CGPA",           type: "number", step: "0.01" },
  { key: "technical",  label: "Technical Skills",type: "text" },
  { key: "softskills", label: "Soft Skills",    type: "text" },
];

function ucfirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }

export default function StudentProfile() {
  const { updateStudent } = useAuth();
  const [profile, setProfile]   = useState(null);
  const [form, setForm]         = useState({});
  const [editing, setEditing]   = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [toast, setToast]       = useState("");
  const [error, setError]       = useState("");

  useEffect(() => {
    API.get("/student/profile")
      .then(({ data }) => { setProfile(data); setForm(data); })
      .catch(() => setError("Could not load profile. Please refresh."));
  }, []);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (files) setResumeFile(files[0]);
    else setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave() {
    setLoading(true);
    setError("");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== undefined && v !== null) fd.append(k, v);
      });
      if (resumeFile) fd.append("resume", resumeFile);

      const { data } = await API.put("/student/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setProfile(data);
      setForm(data);
      updateStudent(data);
      setEditing(false);
      setResumeFile(null);
      showToast("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.msg || "Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCancel() {
    setForm(profile);
    setResumeFile(null);
    setEditing(false);
    setError("");
  }

  if (!profile) {
    return (
      <div style={{ textAlign: "center", padding: "60px", color: "var(--text-muted)" }}>
        {error || "Loading profile..."}
      </div>
    );
  }

  return (
    <div>
      {/* ── Header row ── */}
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2>My Profile</h2>
          <p>Your complete academic and personal details</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {editing ? (
            <>
              <button className="btn-save" onClick={handleSave} disabled={loading}>
                {loading ? "Saving..." : "💾 Save Changes"}
              </button>
              <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
            </>
          ) : (
            <button className="btn-edit" onClick={() => setEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert-error-bar">{error}</div>}

      {/* ── Status banner ── */}
      <div className={`status-banner banner-${profile.status}`}>
        <strong>Account Status:</strong> {ucfirst(profile.status)}
        {profile.status === "pending" && " — Your profile is under review by the placement cell."}
        {profile.status === "approved" && " — You are eligible to apply for placement drives!"}
        {profile.status === "dismissed" && " — Please contact the placement cell for assistance."}
      </div>

      {/* ── Personal Details ── */}
      <div className="card">
        <div className="card-title">👤 Personal Details</div>
        <div className="profile-grid">
          {FIELDS_PERSONAL.map(({ key, label, type, readOnly, options }) => (
            <div className="profile-field" key={key}>
              <div className="pf-label">{label}</div>
              {editing && !readOnly ? (
                type === "select" ? (
                  <select name={key} value={form[key] || ""} onChange={handleChange} className="pf-input">
                    <option value="">Select</option>
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input name={key} type={type} value={form[key] || ""}
                    onChange={handleChange} className="pf-input" />
                )
              ) : (
                <div className="pf-value">{profile[key] || "—"}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Academic Details ── */}
      <div className="card">
        <div className="card-title">📚 Academic Details</div>
        <div className="profile-grid">
          {FIELDS_ACADEMIC.map(({ key, label, type, step }) => (
            <div className="profile-field" key={key}>
              <div className="pf-label">{label}</div>
              {editing ? (
                <input name={key} type={type} step={step} value={form[key] || ""}
                  onChange={handleChange} className="pf-input" />
              ) : (
                <div className="pf-value">{profile[key] || "—"}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Resume ── */}
      <div className="card">
        <div className="card-title">📄 Resume</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          {profile.resume ? (
            <a
              href={`http://localhost:5000/uploads/${profile.resume}`}
              target="_blank" rel="noreferrer"
              className="resume-link"
            >
              📎 View Current Resume
            </a>
          ) : (
            <span style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
              No resume uploaded yet
            </span>
          )}
          {editing && (
            <label className="btn-upload-sm">
              ↑ {profile.resume ? "Update Resume" : "Upload Resume"} (PDF)
              <input type="file" name="resume" accept=".pdf"
                style={{ display: "none" }} onChange={handleChange} />
            </label>
          )}
          {resumeFile && (
            <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
              Selected: {resumeFile.name}
            </span>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}