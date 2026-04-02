import { useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import '../../styles/AdminDashboard.css';

// Stored in localStorage for simplicity (no extra DB table needed)
const STORAGE_KEY = 'admin_announcements';

function loadAnnouncements() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState(loadAnnouncements);
  const [form, setForm] = useState({ title: '', message: '', type: 'info' });
  const [toast, setToast] = useState('');

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const handleAdd = (e) => {
    e.preventDefault();
    const newItem = {
      ...form,
      id: Date.now(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
      }),
    };
    const updated = [newItem, ...announcements];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setAnnouncements(updated);
    setForm({ title: '', message: '', type: 'info' });
    showToast('Announcement posted!');
  };

  const handleDelete = (id) => {
    const updated = announcements.filter((a) => a.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setAnnouncements(updated);
    showToast('Announcement deleted');
  };

  const typeColors = {
    info:    { bg: '#eff6ff', color: '#1f4fbf', border: '#bfdbfe' },
    success: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
    warning: { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
    urgent:  { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
  };

  return (
    <div className="dash-layout">
      <AdminSidebar active="announcements" />

      <main className="main-content">
        <div className="page-header">
          <h2>Announcements 📣</h2>
          <p>Post notices for students and recruiters</p>
        </div>

        {/* Post form */}
        <div className="card" style={{ marginBottom: 22 }}>
          <div className="card-title">📝 Post New Announcement</div>
          <form onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label>Title <span className="req">*</span></label>
                <input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. TCS Drive on 15 Oct" required />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}>
                  <option value="info">Info</option>
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Message <span className="req">*</span></label>
              <textarea value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Write the announcement details here..." required />
            </div>
            <button type="submit" className="btn-primary-adm">📣 Post Announcement</button>
          </form>
        </div>

        {/* Announcement list */}
        {announcements.length === 0 ? (
          <div className="card">
            <p style={{ textAlign: 'center', color: 'var(--adm-text-muted)', padding: '32px 0' }}>
              No announcements posted yet
            </p>
          </div>
        ) : (
          announcements.map((a) => {
            const c = typeColors[a.type] || typeColors.info;
            return (
              <div key={a.id} className="card" style={{
                borderLeft: `4px solid ${c.color}`,
                background: c.bg, borderRadius: 10,
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', gap: 16,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{
                      padding: '2px 10px', borderRadius: 999,
                      background: c.border, color: c.color,
                      fontSize: '0.72rem', fontWeight: 700,
                      textTransform: 'uppercase',
                    }}>
                      {a.type}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'var(--adm-text-muted)' }}>
                      {a.createdAt}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: c.color, marginBottom: 4 }}>
                    {a.title}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--adm-text-primary)' }}>
                    {a.message}
                  </div>
                </div>
                <button className="btn-delete" onClick={() => handleDelete(a.id)}>Delete</button>
              </div>
            );
          })
        )}
      </main>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}