import { useEffect, useState } from 'react';
import API from '../../services/api';

export default function StudentMessages() {
  const [messages, setMessages] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    API.get('/messages/my')
      .then((r) => setMessages(r.data))
      .catch(() => setMessages([]))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    await API.patch(`/messages/${id}/read`);
    setMessages((prev) => prev.map((m) => m._id === id ? { ...m, isRead: true } : m));
  };

  const toLabel = { all: 'Everyone', students: 'All Students', individual: 'You' };
  const toColor = { all: '#4f46e5', students: '#1f4fbf', individual: '#d97706' };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
      Loading messages...
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <h2>Messages from Admin</h2>
        <p>Important notices and announcements from the placement cell</p>
      </div>

      {messages.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>💬</div>
          <div style={{ fontWeight: 600 }}>No messages yet</div>
          <div style={{ fontSize: '0.84rem', marginTop: 6 }}>
            Admin messages and placement notices will appear here
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {messages.map((m) => (
            <div
              key={m._id}
              className="card"
              style={{
                borderLeft: `4px solid ${toColor[m.to] || '#4f46e5'}`,
                opacity: m.isRead ? 0.75 : 1,
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onClick={() => !m.isRead && markRead(m._id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {!m.isRead && (
                    <span style={{
                      width: 8, height: 8, background: '#ef4444',
                      borderRadius: '50%', flexShrink: 0, display: 'inline-block'
                    }} />
                  )}
                  <span style={{
                    padding: '2px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700,
                    background: (toColor[m.to] || '#4f46e5') + '22',
                    color: toColor[m.to] || '#4f46e5',
                  }}>
                    {toLabel[m.to] || 'You'}
                  </span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {new Date(m.createdAt).toLocaleString('en-IN')}
                </span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 6 }}>
                {m.subject}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {m.body}
              </div>

              {!m.isRead && (
                <div style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Click to mark as read
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}