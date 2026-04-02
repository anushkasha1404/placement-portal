import { useState, useEffect } from "react";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const FIELDS_COMPANY = [
  { key: "company",     label: "Company Name",  type: "text",   readOnly: true },
  { key: "industry",    label: "Industry",       type: "select",
    options: ["IT Services","Product / SaaS","Banking / Finance","Manufacturing","Consulting","Other"] },
  { key: "website",     label: "Website",        type: "url" },
  { key: "location",    label: "Location",       type: "text" },
  { key: "about",       label: "About Company",  type: "textarea" },
];

const FIELDS_HR = [
  { key: "hrName",      label: "HR Name",        type: "text" },
  { key: "designation", label: "Designation",    type: "text" },
  { key: "email",       label: "Email",          type: "email", readOnly: true },
  { key: "phone",       label: "Phone",          type: "tel" },
];

export default function RecruiterProfile() {
  const { updateRecruiter } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm]       = useState({});
  const [editing, setEditing] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState("");
  const [error, setError]     = useState("");

  useEffect(() => {
    API.get("/recruiter/profile")
      .then(({ data }) => { setProfile(data); setForm(data); })
      .catch(() => setError("Could not load profile. Please refresh."));
  }, []);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (files) setLogoFile(files[0]);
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
      if (logoFile) fd.append("logo", logoFile);

      const { data } = await API.put("/recruiter/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setProfile(data);
      setForm(data);
      updateRecruiter(data);
      setEditing(false);
      setLogoFile(null);
      showToast("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.msg || "Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCancel() {
    setForm(profile);
    setLogoFile(null);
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

  const initials = (profile.company || "R").substring(0, 2).toUpperCase();

  return (
    <div>
      {/* Header */}
      <div
        className="page-header"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
      >
        <div>
          <h2>Company Profile</h2>
          <p>Your registered company details visible to students</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {editing ? (
            <>
              <button className="btn-save" onClick={handleSave} disabled={loading}>
                {loading ? "Saving..." : "💾 Save Changes"}
              </button>
              <button className="btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <button className="btn-edit" onClick={() => setEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert-error-bar">{error}</div>}

      {/* Company avatar + name banner */}
      <div className="card" style={{ display: "flex", alignItems: "center", gap: 20, padding: "20px 24px" }}>
        <div
          style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "var(--rec-grad)", display: "flex",
            alignItems: "center", justifyContent: "center",
            fontSize: "1.4rem", fontWeight: 800, color: "#fff", flexShrink: 0,
          }}
        >
          {profile.logo
            ? <img src={`http://localhost:5000/uploads/${profile.logo}`}
                alt="logo" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover" }} />
            : initials}
        </div>
        <div>
          <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)" }}>
            {profile.company}
          </div>
          <div style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginTop: 3 }}>
            {profile.industry || "—"} &nbsp;·&nbsp; {profile.location || "—"}
          </div>
          {profile.website && (
            <a href={profile.website} target="_blank" rel="noreferrer"
              style={{ fontSize: "0.82rem", color: "var(--rec-1)", marginTop: 4, display: "block" }}>
              🌐 {profile.website}
            </a>
          )}
        </div>
        {editing && (
          <label className="btn-upload-sm" style={{ marginLeft: "auto" }}>
            ↑ Upload Logo
            <input type="file" name="logo" accept=".png,.jpg,.jpeg"
              style={{ display: "none" }} onChange={handleChange} />
          </label>
        )}
        {logoFile && (
          <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Selected: {logoFile.name}
          </span>
        )}
      </div>

      {/* Company Details */}
      <div className="card">
        <div className="card-title">🏢 Company Information</div>
        <div className="profile-grid">
          {FIELDS_COMPANY.map(({ key, label, type, readOnly, options }) => (
            <div className="profile-field" key={key}>
              <div className="pf-label">{label}</div>
              {editing && !readOnly ? (
                type === "select" ? (
                  <select name={key} value={form[key] || ""} onChange={handleChange} className="pf-input">
                    <option value="">Select</option>
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : type === "textarea" ? (
                  <textarea name={key} value={form[key] || ""} onChange={handleChange}
                    className="pf-input" rows={3}
                    style={{ resize: "vertical", fontFamily: "inherit" }} />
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

      {/* HR Contact */}
      <div className="card">
        <div className="card-title">👔 HR Contact Details</div>
        <div className="profile-grid">
          {FIELDS_HR.map(({ key, label, type, readOnly }) => (
            <div className="profile-field" key={key}>
              <div className="pf-label">{label}</div>
              {editing && !readOnly ? (
                <input name={key} type={type} value={form[key] || ""}
                  onChange={handleChange} className="pf-input" />
              ) : (
                <div className="pf-value">{profile[key] || "—"}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Toast */}
      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}