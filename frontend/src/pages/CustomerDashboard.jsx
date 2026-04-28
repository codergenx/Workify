import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import StatusBadge from '../components/StatusBadge';
import { LayoutDashboard, CheckCircle, Clock } from 'lucide-react';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/api/bookings');
        setBookings(data);
      } catch (err) {
        console.error('Failed to fetch bookings', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const pending = bookings.filter(b => b.status === 'PENDING').length;
  const completed = bookings.filter(b => b.status === 'COMPLETED').length;

  return (
    <div className="dashboard-layout">
      <Sidebar variant="customer" />
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">Welcome back, {user?.name}</h1>
          <Link to="/search" className="btn btn-primary">Find Workers</Link>
        </div>

        <div className="stat-cards-row">
          <div className="stat-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <Clock size={28} />
            </div>
            <div className="stat-card-number">{pending}</div>
            <div className="stat-card-label">Pending Requests</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#10b981', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <CheckCircle size={28} />
            </div>
            <div className="stat-card-number">{completed}</div>
            <div className="stat-card-label">Completed Jobs</div>
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl m-0">Recent Bookings</h2>
            <Link to="/my-bookings" className="text-primary text-sm font-bold">View All</Link>
          </div>
          
          {loading ? (
            <p className="py-4 text-center">Loading...</p>
          ) : bookings.length === 0 ? (
            <div className="text-center py-8 border-dashed rounded" style={{ border: '2px dashed var(--border)' }}>
              <p className="mb-4">You have no bookings yet.</p>
              <Link to="/search" className="btn btn-primary">Start a New Job</Link>
            </div>
          ) : (
            <div className="grid gap-4 mt-4 grid-cols-1">
              {bookings.slice(0, 3).map(booking => (
                <div key={booking.id} className="flex justify-between items-center p-4 border rounded" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{booking.worker?.user?.name || 'Worker'}</h4>
                    <p className="text-sm text-muted">Scheduled for: {new Date(booking.serviceDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <StatusBadge status={booking.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
