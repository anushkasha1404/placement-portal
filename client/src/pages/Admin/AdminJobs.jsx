import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getAdminJobs, deleteAdminJob } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

export default function AdminJobs() {
  const [jobs,   setJobs]   = useState([]);
  const [search, setSearch] = useState('');
  const [toast,  setToast]  = useState('');

  const load = () => getAdminJobs().then((r) => setJobs(r.data));
  useEffect(() => { load(); }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const filtered = jobs.filter((j) =>
    `${j.company} ${j.role} ${j.location}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dash-layout">
      <AdminSidebar active="jobs" />

      <main className="main-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>Job Postings</h2>
            <p>All jobs posted by recruiters — review and moderate</p>
          </div>
          <input className="search-bar" placeholder="Search company, role..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Company','Role','Location','Package','Deadline','Action'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="empty-cell">No jobs found</td></tr>
              ) : (
                filtered.map((j) => (
                  <tr key={j._id}>
                    <td className="td-bold">{j.company}</td>
                    <td>{j.role}</td>
                    <td>{j.location || '—'}</td>
                    <td>{j.package || '—'}</td>
                    <td>{j.deadline ? new Date(j.deadline).toLocaleDateString() : '—'}</td>
                    <td>
                      <button className="btn-delete"
                        onClick={async () => {
                          if (!window.confirm('Remove this job posting?')) return;
                          await deleteAdminJob(j._id);
                          showToast('Job removed');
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
      </main>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}