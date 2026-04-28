import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import { Users, UserCheck, BookOpen, Star, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ workers: 0, pending: 0, totalUsers: 0 });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, pendingRes, bookingsRes] = await Promise.all([
          api.get('/api/admin/users'),
          api.get('/api/admin/workers/pending'),
          api.get('/api/admin/bookings')
        ]);

        const allUsers = usersRes.data || [];
        const pendingWorkers = pendingRes.data || [];
        const allBookings = bookingsRes.data || [];

        const totalWorkers = allUsers.filter(u => u.role === 'WORKER').length;

        setStats({
          workers: totalWorkers,
          pending: pendingWorkers.length,
          totalUsers: allUsers.length
        });

        // Combine recent activity
        const activity = [];
        
        // 1. Recent Users
        allUsers.slice(-3).forEach(u => {
          activity.push({
            text: `New user registered: ${u.name} (${u.role.toLowerCase()})`,
            time: new Date(u.createdAt).getTime(),
            dateObj: new Date(u.createdAt),
            color: u.role === 'WORKER' ? '#3b82f6' : '#8b5cf6'
          });
        });

        // 2. Recent Bookings
        allBookings.slice(-3).forEach(b => {
          activity.push({
            text: `Booking #${b.id} is now ${b.status}`,
            time: new Date(b.serviceDate).getTime() + Math.random() * 86400000, 
            dateObj: new Date(b.serviceDate),
            color: b.status === 'COMPLETED' ? '#10b981' : (b.status === 'PENDING' ? '#f59e0b' : '#a855f7')
          });
        });

        // Sort by closest to now
        activity.sort((a, b) => b.time - a.time);

        // Format dates
        activity.forEach(a => {
          const hoursAgo = Math.floor((Date.now() - a.time) / 3600000);
          if (hoursAgo < 1) a.timeStr = 'Just recently';
          else if (hoursAgo < 24) a.timeStr = `${hoursAgo} hr ago`;
          else a.timeStr = a.dateObj.toLocaleDateString();
        });

        setRecentActivity(activity.slice(0, 5));
      } catch (err) {
        console.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar variant="admin" />

      <main className="dashboard-main">
        {/* Admin top bar */}
        <div className="admin-topbar">
          <h2 className="admin-topbar-title">Workify Admin</h2>
          <div className="avatar-circle" title={user?.name}>{initials}</div>
        </div>

        {/* Stat cards */}
        <div className="stat-cards-row">
          <div className="stat-card">
            <div style={{ color: '#3b82f6', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <Users size={28} />
            </div>
            <div className="stat-card-number">{loading ? '...' : stats.workers}</div>
            <div className="stat-card-label">Total Workers</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <UserCheck size={28} />
            </div>
            <div className="stat-card-number">{loading ? '...' : stats.pending}</div>
            <div className="stat-card-label">Pending Approvals</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#10b981', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <TrendingUp size={28} />
            </div>
            <div className="stat-card-number">{loading ? '...' : stats.totalUsers}</div>
            <div className="stat-card-label">Total Users</div>
          </div>
        </div>

        {/* Quick nav cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <Link to="/admin/workers" style={{ textDecoration: 'none' }}>
            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
              <div style={{ background: '#eff6ff', borderRadius: '10px', padding: '0.75rem', color: '#3b82f6' }}>
                <UserCheck size={22} />
              </div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>Worker Approvals</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Review pending worker profiles</div>
              </div>
            </div>
          </Link>
          <Link to="/admin/users" style={{ textDecoration: 'none' }}>
            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
              <div style={{ background: '#f0fdf4', borderRadius: '10px', padding: '0.75rem', color: '#10b981' }}>
                <Users size={22} />
              </div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>User Management</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manage and block accounts</div>
              </div>
            </div>
          </Link>
          <Link to="/admin/bookings" style={{ textDecoration: 'none' }}>
            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
              <div style={{ background: '#fdf4ff', borderRadius: '10px', padding: '0.75rem', color: '#a855f7' }}>
                <BookOpen size={22} />
              </div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>Booking Management</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Oversee all transactions</div>
              </div>
            </div>
          </Link>
          <Link to="/admin/reviews" style={{ textDecoration: 'none' }}>
            <div className="card card-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
              <div style={{ background: '#fff7ed', borderRadius: '10px', padding: '0.75rem', color: '#f97316' }}>
                <Star size={22} />
              </div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>Review Moderation</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Moderate community feedback</div>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Updates panel */}
        <div className="card" style={{ borderRadius: '14px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '1.25rem' }}>
            Recent Updates
          </h3>
          <div className="activity-feed">
            {loading ? (
              <p className="text-muted">Loading feed...</p>
            ) : recentActivity.length === 0 ? (
              <p className="text-muted">No recent activity.</p>
            ) : (
              recentActivity.map((item, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-dot" style={{ background: item.color }} />
                  <span className="activity-text">{item.text}</span>
                  <span className="activity-time">{item.timeStr || item.time}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
