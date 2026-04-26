import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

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
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <h1 className="text-2xl m-0">Welcome back, {user?.name}</h1>
        <Link to="/search" className="btn btn-primary">Find Workers</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card text-center py-8">
          <h2 className="text-4xl text-warning font-bold mb-2">{pending}</h2>
          <p className="text-muted text-sm uppercase tracking-wide font-bold">Pending Requests</p>
        </div>
        <div className="card text-center py-8">
          <h2 className="text-4xl text-success font-bold mb-2">{completed}</h2>
          <p className="text-muted text-sm uppercase tracking-wide font-bold">Completed Jobs</p>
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
    </div>
  );
};

export default CustomerDashboard;
