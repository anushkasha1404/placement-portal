import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getAdminStats } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    students: 0, recruiters: 0, jobs: 0,
    applications: 0, companies: 0, placed: 0,
  });
  const [toast, setToast] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getAdminStats()
      .then((r) => setStats(r.data))
      .catch(() => showToast('Could not load stats'));
  }, []);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  const cards = [
    { label: 'Total Students',  value: stats.students,     icon: '🎓', cls: 'icon-blue' },
    { label: 'Recruiters',      value: stats.recruiters,   icon: '🏢', cls: 'icon-teal' },
    { label: 'Job Postings',    value: stats.jobs,         icon: '📢', cls: 'icon-amber' },
    { label: 'Applications',    value: stats.applications, icon: '📋', cls: 'icon-indigo' },
    { label: 'Companies',       value: stats.companies,    icon: '🏗️', cls: 'icon-teal' },
    { label: 'Students Placed', value: stats.placed,       icon: '🏆', cls: 'icon-green' },
  ];

  const quickLinks = [
    { label: 'Manage Students',     path: '/admin/students',      icon: '🎓' },
    { label: 'Manage Companies',    path: '/admin/companies',     icon: '🏢' },
    { label: 'View Applications',   path: '/admin/applications',  icon: '📋' },
    { label: 'Placement Results',   path: '/admin/results',       icon: '🏆' },
    { label: 'Manage Jobs',         path: '/admin/jobs',          icon: '📢' },
    { label: 'Announcements',       path: '/admin/announcements', icon: '📣' },
  ];

  return (
    <div className="dash-layout">
      <AdminSidebar active="dashboard" />

      <main className="main-content">
        <div className="page-header">
          <h2>Dashboard Overview</h2>
          <p>Welcome back, Administrator</p>
        </div>

        {/* Stats grid */}
        <div className="stats-row" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 22 }}>
          {cards.map((c) => (
            <div className="stat-card" key={c.label}>
              <div className={`stat-icon ${c.cls}`}>{c.icon}</div>
              <div className="stat-number">{c.value}</div>
              <div className="stat-label">{c.label}</div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="card">
          <div className="card-title">⚡ Quick Actions</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {quickLinks.map((q) => (
              <button
                key={q.path}
                onClick={() => navigate(q.path)}
                style={{
                  padding: '14px', background: 'var(--adm-surface)',
                  border: '1.5px solid var(--adm-border)', borderRadius: 10,
                  cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: '0.88rem', fontWeight: 600,
                  color: 'var(--adm-text-primary)',
                  display: 'flex', alignItems: 'center', gap: 8,
                  transition: 'background 0.2s, border-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#eef2ff';
                  e.currentTarget.style.borderColor = 'var(--adm-1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--adm-surface)';
                  e.currentTarget.style.borderColor = 'var(--adm-border)';
                }}
              >
                <span style={{ fontSize: 18 }}>{q.icon}</span>
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </main>

      {toast && <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>}
    </div>
  );
}