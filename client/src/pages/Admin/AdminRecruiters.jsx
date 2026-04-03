import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getRecruiters, deleteRecruiter } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

export default function AdminRecruiters() {
  const [recruiters, setRecruiters] = useState([]);
  const [search,     setSearch]     = useState('');
  const [toast,      setToast]      = useState('');

  const load = () => getRecruiters().then((r) => setRecruiters(r.data));
  useEffect(() => { load(); }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const filtered = recruiters.filter((r) =>
    `${r.company} ${r.hrName} ${r.email} ${r.industry}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dash-layout">
      <AdminSidebar active="recruiters" />

      <main className="main-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>Recruiter Management</h2>
            <p>All companies registered on the placement portal</p>
          </div>
          <input
            className="search-bar"
            placeholder="Search company, HR name, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Company','HR Name','Email','Industry','Location','Phone','Action'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="empty-cell">No recruiters registered yet</td></tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r._id}>
                    <td className="td-bold">{r.company}</td>
                    <td>{r.hrName}</td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--adm-text-muted)' }}>{r.email}</td>
                    <td>{r.industry || '—'}</td>
                    <td>{r.location || '—'}</td>
                    <td>{r.phone || '—'}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={async () => {
                          if (!window.confirm(`Remove ${r.company}?`)) return;
                          await deleteRecruiter(r._id);
                          showToast('Recruiter removed');
                          load();
                        }}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--adm-text-muted)' }}>
          Total registered recruiters: <strong>{recruiters.length}</strong>
        </div>
      </main>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}