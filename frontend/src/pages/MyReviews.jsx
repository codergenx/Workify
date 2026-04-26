import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';

const MyReviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await api.get(`/api/reviews/worker/${user.id}`);
        setReviews(data);
      } catch (err) {
        console.error('Failed to fetch reviews', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [user.id]);

  const averageRating = reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : 0;

  return (
    <div className="container py-8">
      <div className="flex justify-between items-end border-b pb-4 mb-8">
        <h1 className="text-2xl m-0">My Client Feedbacks</h1>
        {reviews.length > 0 && (
          <div className="flex flex-col items-end gap-1">
            <span className="text-lg font-bold">Average: {averageRating} / 5.0</span>
            <StarRating rating={Math.round(averageRating)} />
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading your feedback...</div>
      ) : reviews.length === 0 ? (
        <div className="card text-center py-16 border-dashed shadow-none">
          <p className="text-lg text-muted">You have no reviews yet. Complete some jobs successfully to get feedback!</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {reviews.map(review => (
            <div key={review.id} className="card shadow-sm border-l-4" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg">{review.customer?.name}</h4>
                  <span className="text-sm text-muted block mt-1">Written on {new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-col items-end">
                  <StarRating rating={review.rating} />
                  <span className="text-xs font-bold text-warning mt-1">{review.rating} Stars</span>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded text-dark border" style={{ borderColor: 'var(--border)' }}>
                <span className="text-muted italic text-3xl leading-none absolute" style={{ marginTop: '-8px' }}>"</span>
                <p className="indent-6">{review.comment}</p>
                <span className="text-muted italic text-3xl leading-none absolute right-6" style={{ marginTop: '-18px' }}>"</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;
