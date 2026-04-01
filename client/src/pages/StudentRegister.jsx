import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/StudentLoginRegister.css";

export default function StudentRegister() {
  const navigate = useNavigate();
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fname: "", lname: "", email: "", password: "",
    gender: "", dob: "", phone: "", city: "",
    roll: "", dept: "", course: "", year: "",
    cgpa: "", technical: "", softskills: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ msg: "", type: "" });

    try {
      const { data } = await API.post("/auth/student/register", form);
      setAlert({ msg: data.msg, type: "success" });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setAlert({
        msg: err.response?.data?.msg || "Registration failed.",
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
          <Link to="/login" className="auth-tab">Login</Link>
          <span className="auth-tab active">Register</span>
        </div>

        <div className="auth-body">
          {alert.msg && (
            <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">👤 Personal Details</div>

            <div className="form-row">
              <div className="form-group">
                <label>First Name <span className="req">*</span></label>
                <input name="fname" type="text" placeholder="First name"
                  value={form.fname} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Last Name <span className="req">*</span></label>
                <input name="lname" type="text" placeholder="Last name"
                  value={form.lname} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email <span className="req">*</span></label>
                <input name="email" type="email" placeholder="yourname@skit.ac.in"
                  value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Password <span className="req">*</span></label>
                <input name="password" type="password" placeholder="Create password"
                  value={form.password} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="">Select gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input name="dob" type="date" value={form.dob} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input name="phone" type="tel" placeholder="10-digit number"
                  value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>City</label>
                <input name="city" type="text" placeholder="Jaipur"
                  value={form.city} onChange={handleChange} />
              </div>
            </div>

            <div className="form-section-title">📚 Academic Details</div>

            <div className="form-row">
              <div className="form-group">
                <label>Roll Number <span className="req">*</span></label>
                <input name="roll" type="text" placeholder="24ESKCA028"
                  value={form.roll} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Department <span className="req">*</span></label>
                <input name="dept" type="text" placeholder="CSE-AI"
                  value={form.dept} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Course</label>
                <input name="course" type="text" placeholder="B.Tech"
                  value={form.course} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Passing Year</label>
                <input name="year" type="number" placeholder="2027"
                  value={form.year} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>CGPA</label>
                <input name="cgpa" type="number" step="0.01" placeholder="8.5"
                  value={form.cgpa} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Technical Skills</label>
                <input name="technical" type="text" placeholder="C, Python, React"
                  value={form.technical} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Soft Skills</label>
              <input name="softskills" type="text" placeholder="Communication, Leadership"
                value={form.softskills} onChange={handleChange} />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </button>

            <div className="auth-switch">
              Already registered? <Link to="/login">Login here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}