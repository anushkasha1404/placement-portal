import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getApplications, updateAppStatus } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

const FILTERS = ['all', 'pending', 'approved', 'dismissed'];

export default function AdminApplications() {
  const [apps,   setApps]   = useState([]);
  const [filter, setFilter] = useState('all');
  const [toast,  setToast]  = useState('');

  const load = () => getApplications().then((r) => setApps(r.data));
  useEffect(() => { load(); }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const handleStatus = async (id, status) => {
    await updateAppStatus(id, status);
    showToast(`Application marked as ${status}`);
    load();
  };

  const filtered = filter === 'all' ? apps : apps.filter((a) => a.status === filter);

  return (
    <div className="dash-layout">
      <AdminSidebar active="applications" />

      <main className="main-content">
        <div className="page-header">
          <h2>Application Management</h2>
          <p>Review and manage all student job applications</p>
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '6px 16px', borderRadius: 999,
                border: '1.5px solid',
                borderColor: filter === f ? 'var(--adm-1)' : 'var(--adm-border)',
                background: filter === f ? 'var(--adm-1)' : '#fff',
                color: filter === f ? '#fff' : 'var(--adm-text-secondary)',
                fontSize: '0.82rem', fontWeight: 600,
                cursor: 'pointer', fontFamily: 'inherit',
                textTransform: 'capitalize',
              }}>
              {f}
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Student','Email','Dept','Job Role','Company','Status','Actions'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="empty-cell">No applications found</td></tr>
              ) : (
                filtered.map((a) => (
                  <tr key={a._id}>
                    <td className="td-bold">
                      {a.studentId?.fname} {a.studentId?.lname}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--adm-text-muted)' }}>
                      {a.studentId?.email}
                    </td>
                    <td>{a.studentId?.dept || '—'}</td>
                    <td>{a.jobId?.role || '—'}</td>
                    <td>{a.jobId?.company || '—'}</td>
                    <td>
                      <span className={`badge-pill badge-${a.status || 'pending'}`}>
                        {a.status || 'pending'}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-sm-approve"
                        onClick={() => handleStatus(a._id, 'approved')}>
                        Approve
                      </button>
                      <button className="btn-sm-dismiss"
                        onClick={() => handleStatus(a._id, 'dismissed')}>
                        Dismiss
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}