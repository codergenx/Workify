import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import Sidebar from '../components/Sidebar';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { MapPin, DollarSign, Briefcase, Star, Clock, User } from 'lucide-react';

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

  if (loading) {
    return (
      <div className="dashboard-layout">
        <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
        <main className="dashboard-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p className="text-muted">Loading profile…</p>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="dashboard-layout">
        <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
        <main className="dashboard-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="text-center py-12">
            <h2 className="text-xl mb-4">Professional profile not found</h2>
            <Link to="/" className="btn btn-primary">Return Home</Link>
          </div>
        </main>
      </div>
    );
  }

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const initials = profile.user?.name
    ? profile.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  return (
    <div className="dashboard-layout">
      <Sidebar variant={user?.role?.toLowerCase() === 'admin' ? 'admin' : (user?.role?.toLowerCase() === 'customer' ? 'customer' : 'worker')} />
      <main className="dashboard-main">
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="card" style={{ borderRadius: '18px', padding: '2rem' }}>

            {/* Header — avatar + name + profession + rating */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{
                width: '72px', height: '72px', borderRadius: '50%', background: 'var(--primary)',
                color: 'white', fontWeight: '700', fontSize: '1.4rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                {initials}
              </div>
              <div>
                <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>
                  {profile.user?.name}
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>
                  {profile.profession || profile.skills?.[0] || 'Professional'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <StarRating rating={avgRating ? parseFloat(avgRating) : 0} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {avgRating ? `${avgRating} · ` : ''}{reviews.length} review{reviews.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Info rows */}
            <div style={{ marginBottom: '2rem' }}>
              <div className="info-row">
                <span className="info-row-label"><User size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />About</span>
                <span className="info-row-value">
                  {profile.description ||
                    `Professional in ${profile.skills?.join(', ')} based in ${profile.location}. Dedicated to providing top-quality service.`}
                </span>
              </div>

              <div className="info-row">
                <span className="info-row-label"><Briefcase size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />Skills</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {profile.skills?.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="info-row">
                <span className="info-row-label"><DollarSign size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />Pricing</span>
                <span className="info-row-value">
                  Rs. {profile.pricePerHour}/hr
                  {profile.fixedRate && ` · Fixed: Rs. ${profile.fixedRate}`}
                </span>
              </div>

              <div className="info-row">
                <span className="info-row-label"><MapPin size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />Location</span>
                <span className="info-row-value">{profile.location}</span>
              </div>

              <div className="info-row">
                <span className="info-row-label"><Clock size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />Experience</span>
                <span className="info-row-value">
                  {profile.experience ? `${profile.experience} years` : 'Not specified'}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {user?.role === 'CUSTOMER' ? (
                <Link
                  to={`/book/${profile.user.id}`}
                  className="btn btn-primary"
                  style={{ borderRadius: '9999px', padding: '0.7rem 2rem', fontWeight: '700' }}
                >
                  Request Service
                </Link>
              ) : !user ? (
                <Link
                  to="/login"
                  className="btn btn-primary"
                  style={{ borderRadius: '9999px', padding: '0.7rem 2rem', fontWeight: '700' }}
                >
                  Login to Book
                </Link>
              ) : null}

              {user?.role === 'WORKER' && user?.id === profile?.user?.id && (
                <Link
                  to="/profile-setup"
                  className="btn btn-outline"
                  style={{ borderRadius: '9999px', padding: '0.7rem 2rem', fontWeight: '700' }}
                >
                  Edit Profile
                </Link>
              )}
            </div>

            {/* Reviews section */}
            {reviews.length > 0 && user?.role !== 'WORKER' && (
              <div style={{ marginTop: '2.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--primary)' }}>
                  Reviews ({reviews.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {reviews.map(review => (
                    <div key={review.id} style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>
                          {user?.role === 'ADMIN' ? review.customer?.name : 'Anonymous'}
                        </span>
                        <StarRating rating={review.rating} />
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 0 }}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default WorkerProfile;
