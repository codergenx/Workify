import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import { BookOpen, Clock, CheckCircle2, Calendar } from 'lucide-react';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const { addToast } = useToast();
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/api/admin/bookings');
      setBookings(data);
    } catch (err) {
      // Endpoint may not exist yet — show empty state gracefully
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const hideBooking = async (id) => {
    try {
      await api.put(`/api/admin/bookings/${id}/hide`);
      addToast('Booking hidden', 'success');
      fetchBookings();
    } catch (err) {
      addToast('Failed to hide booking', 'error');
    }
  };

  const bookingInitials = (name) =>
    name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  const filtered = bookings.filter(b => {
    if (activeTab === 'all') return true;
    return b.status?.toLowerCase() === activeTab;
  });

  const pending = bookings.filter(b => b.status === 'PENDING').length;
  const completedToday = bookings.filter(b => {
    if (b.status !== 'COMPLETED') return false;
    const today = new Date().toDateString();
    return new Date(b.updatedAt).toDateString() === today;
  }).length;

  const statusBadgeStyle = (status) => {
    const map = {
      PENDING:    { background: '#fef08a', color: '#854d0e' },
      ACCEPTED:   { background: '#bbf7d0', color: '#166534' },
      COMPLETED:  { background: '#bfdbfe', color: '#1e40af' },
      CANCELLED:  { background: '#fecaca', color: '#991b1b' },
      IN_PROGRESS:{ background: '#e0e7ff', color: '#3730a3' },
    };
    return map[status] || { background: '#f3f4f6', color: '#4b5563' };
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

  return (
    <div className="dashboard-layout">
      <Sidebar variant="admin" />

      <main className="dashboard-main">
        {/* Admin top bar */}
        <div className="admin-topbar">
          <h2 className="admin-topbar-title">Workify Admin</h2>
          <div className="avatar-circle" title={user?.name}>{initials}</div>
        </div>

        <h1 className="dashboard-title" style={{ marginBottom: '1.5rem' }}>Booking Management</h1>

        {/* Stat cards */}
        <div className="stat-cards-row">
          <div className="stat-card">
            <div style={{ color: '#3b82f6', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <BookOpen size={24} />
            </div>
            <div className="stat-card-number">{bookings.length}</div>
            <div className="stat-card-label">Total Bookings</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <Clock size={24} />
            </div>
            <div className="stat-card-number">{pending}</div>
            <div className="stat-card-label">Pending</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#10b981', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <CheckCircle2 size={24} />
            </div>
            <div className="stat-card-number">{completedToday}</div>
            <div className="stat-card-label">Completed Today</div>
          </div>
        </div>

        {/* Tab filters */}
        <div className="tab-bar">
          {[
            { key: 'all', label: 'All Bookings' },
            { key: 'completed', label: 'Completed' },
            { key: 'cancelled', label: 'Cancelled' },
            { key: 'in_progress', label: 'In Progress' },
          ].map(t => (
            <button
              key={t.key}
              className={`tab-btn${activeTab === t.key ? ' active' : ''}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Booking cards */}
        {loading ? (
          <p className="text-muted text-center" style={{ paddingTop: '3rem' }}>Loading bookings…</p>
        ) : filtered.length === 0 ? (
          <div className="card text-center" style={{ padding: '4rem', borderStyle: 'dashed' }}>
            <p className="text-muted">No bookings found.</p>
          </div>
        ) : (
          <div>
            {filtered.map(booking => (
              <div key={booking.id} className="card" style={{ borderRadius: '12px', padding: '1.25rem', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  {/* Customer avatar */}
                  <div className="data-card-avatar" style={{ flexShrink: 0, borderRadius: '10px' }}>
                    {bookingInitials(booking.customer?.name)}
                  </div>

                  {/* Booking details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <span style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                          {booking.customer?.name || 'Customer'}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>
                          <Calendar size={12} style={{ display: 'inline', marginRight: '0.2rem' }} />
                          {formatDate(booking.createdAt)}
                        </span>
                      </div>
                      <span
                        className="badge"
                        style={{ ...statusBadgeStyle(booking.status), padding: '0.3rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '700' }}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                      <strong>Booking ID:</strong> #{booking.id?.toString().slice(-6) || '—'}
                      &nbsp;·&nbsp;
                      <strong>Worker:</strong> {booking.worker?.name || '—'}
                      &nbsp;·&nbsp;
                      <strong>Service:</strong> {booking.service || booking.notes || '—'}
                      {booking.amount && (<><span>&nbsp;·&nbsp;</span><strong>Amount:</strong> Rs. {booking.amount}</>)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    <button
                      className="btn-sm-outline"
                      style={{ borderColor: '#f59e0b', color: '#b45309' }}
                    >
                      In Progress
                    </button>
                    <button
                      className="btn-sm-danger"
                      onClick={() => hideBooking(booking.id)}
                    >
                      Hide
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingManagement;
