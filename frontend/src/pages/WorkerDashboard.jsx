import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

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
          // Wrap profile fetch to catch 404 cleanly since it might not be created yet 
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
  const profileComplete = !!profile;

  if (loading) return <div className="container py-12 text-center text-muted">Loading your dashboard...</div>;

  return (
    <div className="container py-8">
      <h1 className="text-2xl mb-6 border-b pb-4">Worker Dashboard</h1>
      
      {!profileComplete && (
        <div className="card mb-8 shadow-sm" style={{ backgroundColor: '#fffbeb', borderColor: '#fcd34d' }}>
          <h3 className="text-warning text-xl mb-2 flex items-center gap-2 font-bold">⚠️ Action Required: Complete Your Profile</h3>
          <p className="text-muted mb-4">You must create a worker profile outlining your skills and rates before you can appear in public search results and receive booking requests.</p>
          <Link to="/profile-setup" className="btn btn-warning" style={{ backgroundColor: '#f59e0b', color: 'white', fontWeight: 'bold' }}>Setup Profile Now</Link>
        </div>
      )}

      {profile && !profile.isApproved && (
        <div className="card mb-8 shadow-sm" style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}>
          <h3 className="text-info text-xl mb-2 flex items-center gap-2 font-bold">ℹ️ Profile Awaiting Approval</h3>
          <p className="text-muted mb-0">Your profile is currently under review by an administrator. You will become visible in marketplace searches as soon as it is approved.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
         <div className="card text-center py-10 shadow-sm border-0" style={{ backgroundColor: '#fff', borderTop: '4px solid var(--warning)' }}>
          <h2 className="text-5xl text-warning font-bold mb-3">{pendingRequests}</h2>
          <p className="text-muted text-sm uppercase tracking-wider font-bold">Pending Booking Requests</p>
          <Link to="/bookings" className="btn btn-outline btn-sm mt-6">Review Requests</Link>
        </div>
        <div className="card text-center py-10 shadow-sm border-0" style={{ backgroundColor: '#fff', borderTop: '4px solid var(--success)' }}>
          <h2 className="text-5xl text-success font-bold mb-3">{bookings.filter(b=>b.status==='COMPLETED').length}</h2>
          <p className="text-muted text-sm uppercase tracking-wider font-bold">Completed Jobs</p>
          <Link to="/my-reviews" className="btn btn-outline btn-sm mt-6">View Feedback</Link>
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;
