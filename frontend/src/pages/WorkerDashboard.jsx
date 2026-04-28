import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';

const WorkerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [bookingsRes, profileRes] = await Promise.all([
          api.get('/api/bookings'),
          api.get(`/api/profiles/me`).catch(() => ({ data: null }))
        ]);
        setBookings(bookingsRes.data);
        setProfile(profileRes.data);
      } catch (err) {
        console.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user.id]);

  const pendingRequests = bookings.filter(b => b.status === 'PENDING').length;
  const completedJobs = bookings.filter(b => b.status === 'COMPLETED').length;
  const profileComplete = !!profile;

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar variant="worker" />
        <main className="dashboard-main">
          <p className="text-muted text-center" style={{ paddingTop: '4rem' }}>Loading your dashboard…</p>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar variant="worker" />

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">Worker Dashboard</h1>
        </div>

        {/* Search bar */}
        <div className="search-bar-wrap">
          <input
            className="search-bar"
            type="text"
            placeholder="Search for workers..."
          />
        </div>

        {/* Alert banners */}
        {!profileComplete && (
          <div className="card mb-6" style={{ backgroundColor: '#fffbeb', borderColor: '#fcd34d', borderLeft: '4px solid #f59e0b' }}>
            <h3 style={{ color: '#92400e', fontSize: '1rem', marginBottom: '0.5rem', fontWeight: '700' }}>
              ⚠️ Action Required: Complete Your Profile
            </h3>
            <p className="text-muted" style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              You must create a worker profile before you can appear in search results and receive bookings.
            </p>
            <Link to="/profile-setup" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1.25rem' }}>
              Setup Profile Now
            </Link>
          </div>
        )}

        {profile && !profile.isApproved && (
          <div className="card mb-6" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe', borderLeft: '4px solid #3b82f6' }}>
            <h3 style={{ color: '#1e40af', fontSize: '1rem', marginBottom: '0.5rem', fontWeight: '700' }}>
              ℹ️ Profile Awaiting Approval
            </h3>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: 0 }}>
              Your profile is under review by an administrator. You'll appear in search results once approved.
            </p>
          </div>
        )}

        {/* Stat cards — 3 side by side */}
        <div className="stat-cards-row">
          <div className="stat-card">
            <div className="stat-card-number">{bookings.length}</div>
            <div className="stat-card-label">Total Bookings</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-number">{pendingRequests}</div>
            <div className="stat-card-label">Pending Requests</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-number">{completedJobs}</div>
            <div className="stat-card-label">Performance Review</div>
          </div>
        </div>

        {/* Quick links */}
        <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
          <Link to="/bookings" className="btn btn-outline" style={{ borderRadius: '8px' }}>
            Review Pending Requests
          </Link>
          <Link to="/my-reviews" className="btn btn-outline" style={{ borderRadius: '8px' }}>
            View Feedback
          </Link>
        </div>
      </main>
    </div>
  );
};

export default WorkerDashboard;
