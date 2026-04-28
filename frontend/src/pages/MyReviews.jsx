import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import StarRating from '../components/StarRating';
import { Star, Briefcase } from 'lucide-react';

const MyReviews = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState({ reviewCount: 0, averageRating: 0, totalServices: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkerStats = async () => {
      try {
        const [reviewsRes, bookingsRes] = await Promise.all([
          api.get(`/api/reviews/worker/${user.id}`),
          api.get('/api/bookings')
        ]);
        
        const reviews = reviewsRes.data || [];
        const avgRating = reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : 0;
        
        const myBookings = bookingsRes.data || [];
        const completedServices = myBookings.filter(b => b.status === 'COMPLETED').length;

        setMetrics({
          reviewCount: reviews.length,
          averageRating: avgRating,
          totalServices: completedServices
        });
      } catch (err) {
        console.error('Failed to fetch worker metrics', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkerStats();
  }, [user.id]);

  return (
    <div className="dashboard-layout">
      <Sidebar variant="worker" />
      <main className="dashboard-main">
        <h1 className="dashboard-title mb-8">My Performance Metrics</h1>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading your feedback metrics...</div>
      ) : (
        <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          
          <div className="card text-center py-8">
            <div style={{ color: '#f59e0b', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Star size={42} />
            </div>
            <h2 className="text-3xl font-bold text-dark">{metrics.averageRating}</h2>
            <div className="mb-2">
              <StarRating rating={Math.round(metrics.averageRating)} />
            </div>
            <p className="text-muted m-0">Average Rating (from {metrics.reviewCount} customer{metrics.reviewCount !== 1 ? 's' : ''})</p>
          </div>

          <div className="card text-center py-8">
            <div style={{ color: '#10b981', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Briefcase size={42} />
            </div>
            <h2 className="text-3xl font-bold text-dark">{metrics.totalServices}</h2>
            <p className="text-muted m-0 mt-3">Total Completed Services</p>
          </div>

        </div>
      )}

      <div className="mt-8 bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-lg text-sm">
        <strong>Privacy Note:</strong> To protect customer privacy and encourage honest feedback, individual customer reviews and their comments are hidden. You are only provided with aggregated rating values.
      </div>

      </main>
    </div>
  );
};

export default MyReviews;
