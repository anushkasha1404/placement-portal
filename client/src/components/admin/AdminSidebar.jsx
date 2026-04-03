import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { key: 'dashboard',    icon: '▦',  label: 'Dashboard' },
  { key: 'students',     icon: '🎓', label: 'Students' },
  { key: 'recruiters',   icon: '🏢', label: 'Recruiters' }, 
  { key: 'companies',    icon: '🏢', label: 'Companies' },
  { key: 'jobs',         icon: '📢', label: 'Job Postings' },
  { key: 'applications', icon: '📋', label: 'Applications' },
  { key: 'results',      icon: '🏆', label: 'Results' },
  { key: 'messages',     icon: '💬', label: 'Messages' },
  { key: 'announcements',icon: '📣', label: 'Announcements' },
];

export default function AdminSidebar({ active }) {
  const navigate = useNavigate();
  const { logoutAdmin } = useAuth();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin-login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-row">
          <div className="brand-icon">🛡️</div>
          <div>
            <div className="brand-name">SKIT Placement</div>
            <div className="brand-sub">Admin Portal</div>
          </div>
        </div>
      </div>

      <div className="sidebar-user">
        <div className="user-chip">
          <div className="user-avatar">A</div>
          <div>
            <div className="user-name">Administrator</div>
            <div className="user-role">Super Admin</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Management</div>
        {NAV.map((item) => (
          <div
            key={item.key}
            className={`nav-item ${active === item.key ? 'active' : ''}`}
            onClick={() => navigate(`/admin/${item.key}`)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}