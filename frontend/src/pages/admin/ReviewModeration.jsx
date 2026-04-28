import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import StarRating from '../../components/StarRating';
import { Star, Flag, CheckCircle } from 'lucide-react';

const ReviewModeration = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const { addToast } = useToast();
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  const fetchReviews = async () => {
    try {
      const { data } = await api.get('/api/admin/reviews');
      setReviews(data);
    } catch (err) {
      // Endpoint may not exist yet — show empty state gracefully
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReviews(); }, []);

  const updateReviewStatus = async (id, isHidden) => {
    try {
      await api.put(`/api/admin/reviews/${id}/visibility`, { isHidden });
      addToast(`Review marked as ${isHidden ? 'hidden' : 'visible'}`, 'success');
      fetchReviews();
    } catch (err) {
      addToast('Failed to update review visibility', 'error');
    }
  };

  const reviewInitials = (name) =>
    name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  const filtered = reviews.filter(r => {
    if (activeTab === 'hidden') return r.isHidden;
    if (activeTab === 'visible') return !r.isHidden;
    return true;
  });

  const hidden = reviews.filter(r => r.isHidden).length;
  const visible = reviews.filter(r => !r.isHidden).length;

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

  return (
    <div className="dashboard-layout">
      <Sidebar variant="admin" />

      <main className="dashboard-main">
        {/* Admin top bar */}
        <div className="admin-topbar">
          <h2 className="admin-topbar-title">Workify Admin</h2>
          <div className="avatar-circle" title={user?.name}>{initials}</div>
        </div>

        <h1 className="dashboard-title" style={{ marginBottom: '1.5rem' }}>Review Management</h1>

        {/* Stat cards */}
        <div className="stat-cards-row">
          <div className="stat-card">
            <div style={{ color: '#3b82f6', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <Star size={24} />
            </div>
            <div className="stat-card-number">{reviews.length}</div>
            <div className="stat-card-label">Total Reviews</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#f59e0b', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <CheckCircle size={24} />
            </div>
            <div className="stat-card-number">{visible}</div>
            <div className="stat-card-label">Visible</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#ef4444', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <Flag size={24} />
            </div>
            <div className="stat-card-number">{hidden}</div>
            <div className="stat-card-label">Hidden</div>
          </div>
        </div>

        {/* Tab filters */}
        <div className="tab-bar">
          {[
            { key: 'all', label: 'All Reviews' },
            { key: 'visible', label: 'Visible' },
            { key: 'hidden', label: 'Hidden/Flagged' },
          ].map(t => (
            <button
              key={t.key}
              className={`tab-btn${activeTab === t.key ? ' active' : ''}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Review cards */}
        {loading ? (
          <p className="text-muted text-center" style={{ paddingTop: '3rem' }}>Loading reviews…</p>
        ) : filtered.length === 0 ? (
          <div className="card text-center" style={{ padding: '4rem', borderStyle: 'dashed' }}>
            <p className="text-muted">No reviews found.</p>
          </div>
        ) : (
          <div>
            {filtered.map(review => (
              <div key={review.id} className="card" style={{ borderRadius: '12px', padding: '1.25rem', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  {/* Avatar */}
                  <div className="data-card-avatar" style={{ flexShrink: 0 }}>
                    {reviewInitials(review.customer?.name)}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Header row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <div>
                        <span style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-dark)' }}>
                          {review.customer?.name || 'Anonymous'}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>
                          For: {review.worker?.name || '—'}{review.worker?.workerProfile?.profession ? ` (${review.worker.workerProfile.profession})` : ''}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {formatDate(review.createdAt)}
                      </span>
                    </div>

                    {/* Rating */}
                    <div style={{ marginBottom: '0.4rem' }}>
                      <StarRating rating={review.rating} />
                    </div>

                    {/* Review text */}
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-dark)', marginBottom: '0.4rem', lineHeight: '1.5' }}>
                      {review.comment}
                    </p>

                    {/* Hidden/Flagged reason notice */}
                    {review.isHidden && (
                      <div style={{ background: '#fff7ed', borderLeft: '3px solid #f97316', padding: '0.4rem 0.75rem', borderRadius: '0 6px 6px 0', marginBottom: '0.75rem', fontSize: '0.8rem', color: '#c2410c' }}>
                        <strong>Note:</strong> This review is currently hidden from the public.
                      </div>
                    )}

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        className="btn-sm-success"
                        onClick={() => updateReviewStatus(review.id, false)}
                        disabled={!review.isHidden}
                        style={{ opacity: !review.isHidden ? 0.5 : 1 }}
                      >
                        <CheckCircle size={12} style={{ marginRight: '0.3rem' }} />
                        Make Visible
                      </button>
                      <button
                        className="btn-sm-outline"
                        style={{ borderColor: '#f59e0b', color: '#b45309', opacity: review.isHidden ? 0.5 : 1 }}
                        onClick={() => updateReviewStatus(review.id, true)}
                        disabled={review.isHidden}
                      >
                        <Flag size={12} style={{ marginRight: '0.3rem' }} />
                        Hide / Flag
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ReviewModeration;
