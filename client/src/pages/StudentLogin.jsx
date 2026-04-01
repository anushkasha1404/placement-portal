import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import "../styles/StudentLoginRegister.css";

export default function StudentLogin() {
  const navigate = useNavigate();
  const { loginStudent } = useAuth();
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ msg: "", type: "" });

    try {
      const { data } = await API.post("/auth/student/login", form);
      loginStudent(data.token, data.student);
      navigate("/student/dashboard");
    } catch (err) {
      setAlert({
        msg: err.response?.data?.msg || "Login failed. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-ring">
            <span className="logo-icon">🎓</span>
          </div>
          <h1>Student Portal</h1>
          <p>SKIT Placement Management System</p>
        </div>

        <div className="auth-tabs">
          <span className="auth-tab active">Login</span>
          <Link to="/student-register" className="auth-tab">Register</Link>
        </div>

        <div className="auth-body">
          {alert.msg && (
            <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address <span className="req">*</span></label>
              <input
                name="email" type="email"
                placeholder="yourname@skit.ac.in"
                value={form.email} onChange={handleChange} required
              />
            </div>

            <div className="form-group">
              <label>Password <span className="req">*</span></label>
              <input
                name="password" type="password"
                placeholder="Enter your password"
                value={form.password} onChange={handleChange} required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="auth-switch">
              Don't have an account?{" "}
              <Link to="/student-register">Register here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}