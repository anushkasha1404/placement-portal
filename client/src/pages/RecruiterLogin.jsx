import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/RecruiterLoginRegister.css";
import API from "../services/api";           // ✅ backend API service
import { useAuth } from "../context/AuthContext"; // ✅ AuthContext

export default function RecruiterLogin() {
  const navigate = useNavigate();
  const { loginRecruiter } = useAuth(); // hook from context
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ msg: "", type: "" });

    try {
      const { data } = await API.post("/auth/recruiter/login", form); // backend call
      loginRecruiter(data.token, data.recruiter); // save token & recruiter info
      navigate("/recruiter/dashboard");
    } catch (err) {
      setAlert({
        msg: err.response?.data?.msg || "Login failed",
        type: "error",
      });
    }

    setLoading(false);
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
          <span className="auth-tab active">Login</span>
          <Link to="/recruiter-register" className="auth-tab">Register Company</Link>
        </div>

        <div className="auth-body">
          {alert.msg && (
            <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Company Email <span className="req">*</span></label>
              <input
                name="email"
                type="email"
                placeholder="hr@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password <span className="req">*</span></label>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="auth-switch">
              New recruiter?{" "}
              <Link to="/recruiter-register">Register your company</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}