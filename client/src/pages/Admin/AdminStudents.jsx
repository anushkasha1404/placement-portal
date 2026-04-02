import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getStudents, deleteStudent, updateStudentStatus } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [search,   setSearch]   = useState('');
  const [toast,    setToast]    = useState('');

  const load = () => getStudents().then((r) => setStudents(r.data));
  useEffect(() => { load(); }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const filtered = students.filter((s) =>
    `${s.fname} ${s.lname} ${s.email} ${s.dept}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student ${name}?`)) return;
    await deleteStudent(id);
    showToast('Student deleted');
    load();
  };

  const handleStatus = async (id, status) => {
    await updateStudentStatus(id, status);
    showToast(`Status updated to ${status}`);
    load();
  };

  return (
    <div className="dash-layout">
      <AdminSidebar active="students" />

      <main className="main-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>Student Management</h2>
            <p>View, verify and manage all registered students</p>
          </div>
          <input
            className="search-bar"
            placeholder="Search by name, email, dept..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Name','Email','Roll No','Dept','CGPA','Status','Actions'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="empty-cell">No students found</td></tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s._id}>
                    <td className="td-bold">{s.fname} {s.lname}</td>
                    <td style={{ color: 'var(--adm-text-muted)', fontSize: '0.82rem' }}>{s.email}</td>
                    <td>{s.roll || '—'}</td>
                    <td>{s.dept || '—'}</td>
                    <td>{s.cgpa || '—'}</td>
                    <td>
                      <span className={`badge-pill badge-${s.status || 'pending'}`}>
                        {s.status || 'pending'}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      <button className="btn-sm-approve"
                        onClick={() => handleStatus(s._id, 'approved')}>
                        Approve
                      </button>
                      <button className="btn-sm-dismiss"
                        onClick={() => handleStatus(s._id, 'dismissed')}>
                        Dismiss
                      </button>
                      <button className="btn-delete"
                        onClick={() => handleDelete(s._id, `${s.fname} ${s.lname}`)}>
                        Delete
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