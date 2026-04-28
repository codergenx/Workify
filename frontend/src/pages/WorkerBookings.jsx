import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import StatusBadge from '../components/StatusBadge';
import { MessageCircle } from 'lucide-react';

const WorkerBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/api/bookings');
      setBookings(data);
    } catch (err) {
      addToast('Failed to fetch request queue', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/bookings/${id}/status`, { status });
      addToast(`Booking marked as ${status}`, 'success');
      fetchBookings();
    } catch (err) {
      addToast(err.response?.data?.error || `Failed to update status`, 'error');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar variant="worker" />
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">Incoming Requests</h1>
        </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading your requests...</div>
      ) : bookings.length === 0 ? (
        <div className="card text-center py-16 border-dashed shadow-none">
          <p className="text-lg text-muted">You have no booking requests at this time.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map(booking => (
            <div
              key={booking.id}
              className="card shadow-sm hover:shadow-md transition flex flex-col md:flex-row justify-between items-start gap-5"
              style={{
                borderLeft: booking.status === 'PENDING'
                  ? '4px solid var(--warning)'
                  : booking.status === 'COMPLETED'
                  ? '4px solid var(--success)'
                  : '1px solid var(--border)'
              }}
            >
              <div className="flex-1 w-full">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold">{booking.customer?.name}</h3>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="bg-gray-50 p-4 rounded border mb-4 text-sm" style={{ borderColor: 'var(--border)' }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                    <div>
                      <strong className="text-dark block mb-1">Service Date:</strong>
                      {new Date(booking.serviceDate).toLocaleDateString()}
                    </div>
                    <div>
                      <strong className="text-dark block mb-1">Contact Method:</strong>
                      {booking.customer?.email} <br /> {booking.customer?.phone}
                    </div>
                  </div>

                  {booking.message && (
                    <div className="pt-3 border-t border-dashed" style={{ borderColor: 'var(--border)' }}>
                      <strong className="text-dark block mb-1">Customer Notes:</strong>
                      <p className="italic text-muted">"{booking.message}"</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-56 shrink-0 mt-2 md:mt-0 pt-2 md:pt-0">
                {booking.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => updateStatus(booking.id, 'ACCEPTED')}
                      className="btn btn-success w-full justify-center py-3 font-bold"
                    >
                      Accept Job
                    </button>
                    <button
                      onClick={() => updateStatus(booking.id, 'REJECTED')}
                      className="btn btn-outline w-full justify-center py-2"
                      style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                    >
                      Decline Job
                    </button>
                  </>
                )}

                {booking.status === 'ACCEPTED' && (
                  <>
                    <p className="text-sm text-center text-muted" style={{ marginBottom: '0.25rem' }}>
                      Job is active and accepted.
                    </p>

                    {/* ── Message Customer button ── */}
                    <Link
                      to={`/chat/${booking.id}`}
                      className="btn-message"
                      style={{ justifyContent: 'center', width: '100%' }}
                    >
                      <MessageCircle size={16} />
                      Message Customer
                    </Link>

                    <button
                      onClick={() => updateStatus(booking.id, 'COMPLETED')}
                      className="btn btn-primary w-full justify-center py-3 font-bold"
                    >
                      Mark as Completed
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      </main>
    </div>
  );
};

export default WorkerBookings;
