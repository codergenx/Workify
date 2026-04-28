import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import StatusBadge from '../components/StatusBadge';
import StarRating from '../components/StarRating';
import { MessageCircle } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  // Review Modal State
  const [reviewModal, setReviewModal] = useState({ open: false, bookingId: null, rating: 5, comment: '' });

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/api/bookings');
      setBookings(data);
    } catch (err) {
      addToast('Failed to fetch bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this pending booking automatically?')) return;
    try {
      await api.delete(`/api/bookings/${id}`);
      addToast('Booking cancelled successfully', 'success');
      fetchBookings();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to cancel booking', 'error');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/reviews', {
        bookingId: reviewModal.bookingId,
        rating: reviewModal.rating,
        comment: reviewModal.comment
      });
      addToast('Review submitted successfully!', 'success');
      setReviewModal({ open: false, bookingId: null, rating: 5, comment: '' });
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to submit review', 'error');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar variant="customer" />
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">My Bookings</h1>
        </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="card text-center py-16 border-dashed">
          <p className="text-lg text-muted">You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map(booking => (
            <div
              key={booking.id}
              className="card hover:shadow-md transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div>
                <h3 className="text-xl mb-1 font-bold">{booking.worker?.user?.name || 'Worker'}</h3>
                <p className="text-muted text-sm mb-3">
                  Service Date:{' '}
                  <span className="font-bold text-dark">
                    {new Date(booking.serviceDate).toLocaleDateString()}
                  </span>
                </p>
                <div className="mb-3"><StatusBadge status={booking.status} /></div>
                {booking.message && (
                  <p className="text-sm italic p-3 bg-gray-50 border rounded text-muted mt-2">
                    "{booking.message}"
                  </p>
                )}
              </div>

              <div
                className="flex gap-3 w-full md:w-auto mt-4 md:mt-0 items-center justify-end border-t md:border-0 pt-4 md:pt-0"
                style={{ flexWrap: 'wrap' }}
              >
                {booking.status === 'PENDING' && (
                  <button
                    onClick={() => handleCancel(booking.id)}
                    className="btn btn-outline"
                    style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                  >
                    Cancel Request
                  </button>
                )}

                {/* ── Message Worker button — only when ACCEPTED ── */}
                {booking.status === 'ACCEPTED' && (
                  <Link
                    to={`/chat/${booking.id}`}
                    className="btn-message"
                  >
                    <MessageCircle size={16} />
                    Message Worker
                  </Link>
                )}

                {booking.status === 'COMPLETED' && (
                  <button
                    onClick={() => setReviewModal({ open: true, bookingId: booking.id, rating: 5, comment: '' })}
                    className="btn btn-primary"
                  >
                    Leave a Review
                  </button>
                )}
              </div>
            </div>
            ))}
        </div>
      )}
      </main>

      {/* Review Modal — unchanged */}
      {reviewModal.open && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="card w-full shadow-lg" style={{ maxWidth: '450px', transform: 'scale(1)', animation: 'fadeIn 0.2s ease-out' }}>
            <h3 className="text-xl mb-4 border-b pb-3">Rate your experience</h3>
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group mb-6 text-center">
                <label className="form-label block mb-2">Select Rating</label>
                <div className="flex justify-center transform scale-125">
                  <StarRating
                    rating={reviewModal.rating}
                    onRate={(val) => setReviewModal({ ...reviewModal, rating: val })}
                    readOnly={false}
                  />
                </div>
              </div>
              <div className="form-group mb-6">
                <label className="form-label">Write your review</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="How was the service? Would you recommend them?"
                  value={reviewModal.comment}
                  onChange={e => setReviewModal({ ...reviewModal, comment: e.target.value })}
                  required
                />
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button
                  type="button"
                  className="btn btn-outline px-6"
                  onClick={() => setReviewModal({ open: false, bookingId: null, rating: 5, comment: '' })}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary px-6">Submit Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
