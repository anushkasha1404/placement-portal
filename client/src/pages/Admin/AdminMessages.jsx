import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { sendMessage, getAdminMessages, deleteMessage, getStudents, getRecruiters } from '../../services/adminService';
import '../../styles/AdminDashboard.css';

const EMPTY = { to: 'all', recipientId: '', recipientModel: '', subject: '', body: '' };

export default function AdminMessages() {
  const [messages,  setMessages]  = useState([]);
  const [students,  setStudents]  = useState([]);
  const [recruiters,setRecruiters]= useState([]);
  const [form,      setForm]      = useState(EMPTY);
  const [toast,     setToast]     = useState('');
  const [loading,   setLoading]   = useState(false);

  const load = () => getAdminMessages().then((r) => setMessages(r.data));

  useEffect(() => {
    load();
    getStudents().then((r)   => setStudents(r.data));
    getRecruiters().then((r) => setRecruiters(r.data));
  }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 3000); }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (name === 'to' && value !== 'individual') {
      setForm((p) => ({ ...p, [name]: value, recipientId: '', recipientModel: '' }));
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form };
      if (form.to === 'individual' && form.recipientId) {
        const isStudent = students.find((s) => s._id === form.recipientId);
        payload.recipientModel = isStudent ? 'Student' : 'Recruiter';
      }
      await sendMessage(payload);
      setForm(EMPTY);
      showToast('Message sent successfully!');
      load();
    } catch {
      showToast('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const toLabel = { all: 'Everyone', students: 'All Students', recruiters: 'All Recruiters', individual: 'Individual' };
  const toColor = { all: '#4f46e5', students: '#1f4fbf', recruiters: '#0f6e56', individual: '#d97706' };

  return (
    <div className="dash-layout">
      <AdminSidebar active="messages" />

      <main className="main-content">
        <div className="page-header">
          <h2>Messages 💬</h2>
          <p>Send messages to students, recruiters, or everyone</p>
        </div>

        {/* Compose form */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-title">✉️ Compose New Message</div>
          <form onSubmit={handleSend}>
            <div className="form-row">
              <div className="form-group">
                <label>Send To <span className="req">*</span></label>
                <select name="to" value={form.to} onChange={handleChange}>
                  <option value="all">Everyone (Students + Recruiters)</option>
                  <option value="students">All Students</option>
                  <option value="recruiters">All Recruiters</option>
                  <option value="individual">Individual Person</option>
                </select>
              </div>

              {form.to === 'individual' && (
                <div className="form-group">
                  <label>Select Person <span className="req">*</span></label>
                  <select name="recipientId" value={form.recipientId} onChange={handleChange} required>
                    <option value="">Choose recipient</option>
                    <optgroup label="Students">
                      {students.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.fname} {s.lname} — {s.email}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Recruiters">
                      {recruiters.map((r) => (
                        <option key={r._id} value={r._id}>
                          {r.company} — {r.email}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Subject <span className="req">*</span></label>
              <input name="subject" value={form.subject} onChange={handleChange}
                placeholder="e.g. TCS Drive on 15th Oct — Register Now" required />
            </div>

            <div className="form-group">
              <label>Message <span className="req">*</span></label>
              <textarea name="body" value={form.body} onChange={handleChange}
                rows={5} placeholder="Write your message here..." required />
            </div>

            <button type="submit" className="btn-primary-adm" disabled={loading}>
              {loading ? 'Sending...' : '💬 Send Message'}
            </button>
          </form>
        </div>

        {/* Sent messages */}
        <div className="card-title" style={{ marginBottom: 14, fontSize: '0.95rem', fontWeight: 700, color: 'var(--adm-text-primary)' }}>
          📨 Sent Messages ({messages.length})
        </div>

        {messages.length === 0 ? (
          <div className="card">
            <p style={{ textAlign: 'center', color: 'var(--adm-text-muted)', padding: '32px 0' }}>
              No messages sent yet
            </p>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m._id} className="card" style={{
              borderLeft: `4px solid ${toColor[m.to] || '#4f46e5'}`,
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'flex-start', gap: 16, marginBottom: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{
                    padding: '2px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700,
                    background: toColor[m.to] + '22', color: toColor[m.to],
                    textTransform: 'uppercase',
                  }}>
                    {toLabel[m.to]}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--adm-text-muted)' }}>
                    {new Date(m.createdAt).toLocaleString('en-IN')}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--adm-text-primary)', marginBottom: 4 }}>
                  {m.subject}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--adm-text-secondary)', lineHeight: 1.5 }}>
                  {m.body}
                </div>
              </div>
              <button className="btn-delete"
                onClick={async () => {
                  await deleteMessage(m._id);
                  showToast('Message deleted');
                  load();
                }}>
                Delete
              </button>
            </div>
          ))
        )}
      </main>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}