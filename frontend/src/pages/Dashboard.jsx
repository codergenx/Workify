import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings');
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status`, { status });
      setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div className="container mt-4">Please log in to view dashboard.</div>;

  return (
    <div className="container mt-4 animate-fade-in">
      <h2 style={{ color: 'var(--primary)' }} className="mb-4">My Dashboard</h2>
      
      <div className="card">
        <h3 className="mb-4 flex items-center gap-2"><Calendar /> My Bookings</h3>
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length > 0 ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {bookings.map(b => (
              <div key={b.id} style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: '600' }}>
                    {user.role === 'CUSTOMER' ? `Booking with ${b.worker.user.name}` : `Booking from ${b.customer.name}`}
                  </p>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>Date: {new Date(b.serviceDate).toLocaleDateString()}</p>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>Message: "{b.message}"</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
                  {user.role === 'WORKER' && b.status === 'PENDING' && (
                    <div className="flex gap-2">
                       <button className="btn btn-secondary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }} onClick={() => updateStatus(b.id, 'ACCEPTED')}><CheckCircle size={14}/> Accept</button>
                       <button className="btn btn-danger" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }} onClick={() => updateStatus(b.id, 'REJECTED')}><XCircle size={14}/> Reject</button>
                    </div>
                  )}
                  {user.role === 'WORKER' && b.status === 'ACCEPTED' && (
                    <button className="btn btn-primary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }} onClick={() => updateStatus(b.id, 'COMPLETED')}><CheckCircle size={14}/> Complete</button>
                  )}
                  {user.role === 'CUSTOMER' && b.status === 'COMPLETED' && (
                     <button className="btn btn-primary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }}>Leave Review</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">You have no bookings yet.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
