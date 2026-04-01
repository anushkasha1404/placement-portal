import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/RecruiterLoginRegister.css";

export default function RecruiterRegister() {
  const navigate = useNavigate();
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    company: "", industry: "", website: "", location: "",
    about: "", hrName: "", designation: "", email: "",
    password: "", phone: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const recruiters = JSON.parse(localStorage.getItem("recruiters_db") || "[]");

    if (recruiters.find((r) => r.email === form.email)) {
      setAlert({ msg: "Email already registered. Please login.", type: "error" });
      setLoading(false);
      return;
    }

    const newRecruiter = {
      id: Date.now(),
      ...form,
      registeredAt: new Date().toLocaleDateString(),
    };

    recruiters.push(newRecruiter);
    localStorage.setItem("recruiters_db", JSON.stringify(recruiters));

    setAlert({ msg: "Company registered successfully! Redirecting to login...", type: "success" });
    setLoading(false);
    setTimeout(() => navigate("/recruiter-login"), 1500);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-ring">
            <span className="logo-icon">🏢</span>
          </div>
          <h1>Recruiter Portal</h1>
        </div>

        <div className="auth-tabs">
          <Link to="/recruiter-login" className="auth-tab">Login</Link>
          <span className="auth-tab active">Register Company</span>
        </div>

        <div className="auth-body">
          {alert.msg && (
            <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">
              <span>🏢</span> Company Details
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company Name <span className="req">*</span></label>
                <input name="company" type="text" placeholder="TCS, Infosys..."
                  value={form.company} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Industry <span className="req">*</span></label>
                <select name="industry" value={form.industry} onChange={handleChange} required>
                  <option value="">Select industry</option>
                  <option>IT Services</option>
                  <option>Product / SaaS</option>
                  <option>Banking / Finance</option>
                  <option>Manufacturing</option>
                  <option>Consulting</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Website</label>
                <input name="website" type="url" placeholder="https://company.com"
                  value={form.website} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Location <span className="req">*</span></label>
                <input name="location" type="text" placeholder="Bengaluru / Pan India"
                  value={form.location} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>About Company</label>
              <textarea name="about" rows={3}
                placeholder="Brief description of your company..."
                value={form.about} onChange={handleChange} />
            </div>

            <div className="form-section-title">
              <span>👔</span> HR Contact Details
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>HR Name <span className="req">*</span></label>
                <input name="hrName" type="text" placeholder="Full name"
                  value={form.hrName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Designation</label>
                <input name="designation" type="text" placeholder="HR Manager"
                  value={form.designation} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email <span className="req">*</span></label>
                <input name="email" type="email" placeholder="hr@company.com"
                  value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Password <span className="req">*</span></label>
                <input name="password" type="password" placeholder="Create password"
                  value={form.password} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input name="phone" type="tel" placeholder="Contact number"
                value={form.phone} onChange={handleChange} />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Registering..." : "Register Company"}
            </button>

            <div className="auth-switch">
              Already registered?{" "}
              <Link to="/recruiter-login">Login here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}