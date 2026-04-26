import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';

const WorkerProfile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [profileRes, reviewsRes] = await Promise.all([
          api.get(`/api/profiles/${id}`),
          api.get(`/api/reviews/worker/${id}`)
        ]);
        setProfile(profileRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error('Failed to fetch worker profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [id]);

  if (loading) return <div className="container py-12 text-center text-lg text-muted">Loading profile details...</div>;
  if (!profile) return <div className="container py-12 text-center text-danger text-lg font-bold">Profile not found.</div>;

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="card mb-8">
            <h1 className="text-3xl mb-2">{profile.user?.name}</h1>
            <p className="text-lg text-muted mb-4">{profile.location}</p>
            
            <h3 className="text-xl mb-3 mt-6 border-b pb-2">Skills & Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills?.map((skill, index) => (
                <span key={index} className="badge" style={{ backgroundColor: '#e5e7eb', color: '#1f2937', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                  {skill}
                </span>
              ))}
            </div>
            
            <h3 className="text-xl mb-3 mt-8 border-b pb-2">About</h3>
            <p className="text-muted leading-relaxed">
              Professional expert in {profile.skills?.join(', ')} based in {profile.location}. 
              Dedicated to providing top-quality service and reliable solutions for all your needs.
            </p>
          </div>

          <div className="card">
            <h3 className="text-xl mb-4 border-b pb-2 flex items-center justify-between">
              <span>Reviews</span>
              <span className="badge bg-gray-200">{reviews.length} total</span>
            </h3>
            {reviews.length === 0 ? (
              <p className="text-muted italic py-4">No reviews yet.</p>
            ) : (
              <div className="flex flex-col gap-6 mt-4">
                {reviews.map(review => (
                  <div key={review.id} className="border-b pb-4 last:border-0" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">{review.customer?.name}</h4>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-muted text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="card sticky" style={{ top: '6rem' }}>
            <h3 className="text-xl mb-4 border-b pb-2">Pricing</h3>
            <div className="flex justify-between items-center mb-4">
              <span className="text-muted">Hourly Rate</span>
              <span className="text-3xl font-bold text-primary">${profile.pricePerHour}<span className="text-lg text-muted font-normal">/hr</span></span>
            </div>
            {profile.fixedRate && (
              <div className="flex justify-between items-center mb-6 pt-4 border-t border-dashed">
                <span className="text-muted">Fixed Rate (per job)</span>
                <span className="text-xl font-bold">${profile.fixedRate}</span>
              </div>
            )}
            
            {user?.role === 'CUSTOMER' ? (
              <Link to={`/book/${profile.user.id}`} className="btn btn-primary w-full py-3 text-lg flex justify-center mt-6">
                Request Service
              </Link>
            ) : !user ? (
               <Link to="/login" className="btn btn-primary w-full py-3 text-lg flex justify-center mt-6">
                Login to Book
              </Link>
            ) : (
              <p className="text-center text-sm text-muted mt-6 bg-gray-50 p-3 rounded">Switch to a customer account to book jobs.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
