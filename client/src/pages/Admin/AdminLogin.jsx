import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminLogin } from '../../services/adminService';
import '../../styles/AdminLoginRegister.css';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
  const [form, setForm]   = useState({ email: '', password: '' });
  const [alert, setAlert] = useState({ msg: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ msg: '', type: '' });
    try {
      const { data } = await adminLogin(form);
      loginAdmin(data.token, data.admin);
      navigate('/admin/dashboard');
    } catch (err) {
      setAlert({ msg: err.response?.data?.msg || 'Login failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-ring">
            <span className="logo-icon">🛡️</span>
          </div>
          <h1>Admin Portal</h1>
          <p>SKIT Placement Management System</p>
        </div>

        <div className="auth-body">
          {alert.msg && (
            <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Admin Email <span className="req">*</span></label>
              <input name="email" type="email" placeholder="admin@skit.ac.in"
                value={form.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Password <span className="req">*</span></label>
              <input name="password" type="password" placeholder="Enter admin password"
                value={form.password} onChange={handleChange} required />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login as Admin'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}