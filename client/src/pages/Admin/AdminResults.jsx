import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getResults } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

export default function AdminResults() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    getResults().then((r) => setResults(r.data));
  }, []);

  return (
    <div className="dash-layout">
      <AdminSidebar active="results" />

      <main className="main-content">
        <div className="page-header">
          <h2>Placement Results 🏆</h2>
          <p>Final list of all placed students</p>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Student','Email','Department','CGPA','Company','Role','Package'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    No placements recorded yet
                  </td>
                </tr>
              ) : (
                results.map((r) => (
                  <tr key={r._id}>
                    <td className="td-bold">
                      {r.studentId?.fname} {r.studentId?.lname}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--adm-text-muted)' }}>
                      {r.studentId?.email}
                    </td>
                    <td>{r.studentId?.dept || '—'}</td>
                    <td>{r.studentId?.cgpa || '—'}</td>
                    <td style={{ fontWeight: 600, color: 'var(--adm-2)' }}>
                      {r.jobId?.company || '—'}
                    </td>
                    <td>{r.jobId?.role || '—'}</td>
                    <td>
                      <span className="badge-pill badge-approved">
                        {r.jobId?.package || '—'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}