import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { getCompanies, createCompany, deleteCompany } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

const EMPTY = { name: '', industry: '', website: '', location: '', package: '', about: '' };

export default function AdminCompanies() {
  const [companies, setCompanies] = useState([]);
  const [form,      setForm]      = useState(EMPTY);
  const [showForm,  setShowForm]  = useState(false);
  const [toast,     setToast]     = useState('');

  const load = () => getCompanies().then((r) => setCompanies(r.data));
  useEffect(() => { load(); }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCompany(form);
    setForm(EMPTY);
    setShowForm(false);
    showToast('Company added successfully');
    load();
  };

  return (
    <div className="dash-layout">
      <AdminSidebar active="companies" />

      <main className="main-content">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>Company Management</h2>
            <p>Add and manage companies for placement drives</p>
          </div>
          <button className="btn-primary-adm" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Add Company'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 22 }}>
            <div className="card-title">🏢 New Company Details</div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Company Name <span className="req">*</span></label>
                  <input name="name" value={form.name} onChange={handleChange}
                    placeholder="TCS, Infosys..." required />
                </div>
                <div className="form-group">
                  <label>Industry</label>
                  <select name="industry" value={form.industry} onChange={handleChange}>
                    <option value="">Select industry</option>
                    <option>IT Services</option>
                    <option>Product / SaaS</option>
                    <option>Banking / Finance</option>
                    <option>Manufacturing</option>
                    <option>Consulting</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Website</label>
                  <input name="website" type="url" value={form.website}
                    onChange={handleChange} placeholder="https://company.com" />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input name="location" value={form.location}
                    onChange={handleChange} placeholder="Bengaluru / Pan India" />
                </div>
                <div className="form-group">
                  <label>Package Offered</label>
                  <input name="package" value={form.package}
                    onChange={handleChange} placeholder="6-12 LPA" />
                </div>
                <div className="form-group">
                  <label>About</label>
                  <textarea name="about" value={form.about}
                    onChange={handleChange} placeholder="Brief company description..." />
                </div>
              </div>
              <button type="submit" className="btn-primary-adm">Save Company</button>
            </form>
          </div>
        )}

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Company', 'Industry', 'Location', 'Package', 'Action'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {companies.length === 0 ? (
                <tr><td colSpan={5} className="empty-cell">No companies added yet</td></tr>
              ) : (
                companies.map((c) => (
                  <tr key={c._id}>
                    <td className="td-bold">{c.name}</td>
                    <td>{c.industry || '—'}</td>
                    <td>{c.location || '—'}</td>
                    <td>{c.package || '—'}</td>
                    <td>
                      <button className="btn-delete"
                        onClick={async () => {
                          if (!window.confirm(`Remove ${c.name}?`)) return;
                          await deleteCompany(c._id);
                          showToast('Company removed');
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