import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import { CheckCircle, XCircle, MapPin, DollarSign } from 'lucide-react';

const WorkerApprovals = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const { addToast } = useToast();
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  const fetchWorkers = async () => {
    try {
      const { data } = await api.get('/api/admin/workers/pending');
      setWorkers(data);
      if (data.length > 0) setSelectedWorker(data[0]);
    } catch (err) {
      addToast('Failed to load pending workers', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWorkers(); }, []);

  const toggleApproval = async (id, isApproved) => {
    try {
      await api.put(`/api/admin/workers/${id}/approve`, { isApproved });
      addToast(`Worker profile ${isApproved ? 'approved' : 'rejected'}`, 'success');
      fetchWorkers();
    } catch (err) {
      addToast('Failed to change approval status', 'error');
    }
  };

  const workerInitials = (name) =>
    name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  return (
    <div className="dashboard-layout">
      <Sidebar variant="admin" />

      <main className="dashboard-main">
        {/* Admin top bar */}
        <div className="admin-topbar">
          <h2 className="admin-topbar-title">Workify Admin</h2>
          <div className="avatar-circle" title={user?.name}>{initials}</div>
        </div>

        <h1 className="dashboard-title" style={{ marginBottom: '1.5rem' }}>Pending Worker Approvals</h1>

        {/* Tab filters */}
        <div className="tab-bar">
          <button
            className={`tab-btn${activeTab === 'pending' ? ' active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending ({workers.length})
          </button>
          <button
            className={`tab-btn${activeTab === 'approved' ? ' active' : ''}`}
            onClick={() => setActiveTab('approved')}
          >
            Approved
          </button>
        </div>

        {loading ? (
          <p className="text-muted text-center" style={{ paddingTop: '3rem' }}>Loading pending profiles…</p>
        ) : workers.length === 0 ? (
          <div className="card text-center" style={{ padding: '4rem', borderStyle: 'dashed' }}>
            <p className="text-muted">No pending worker profiles awaiting approval.</p>
          </div>
        ) : (
          /* Two-column layout */
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.25rem', alignItems: 'start' }}>
            {/* Left — scrollable name list */}
            <div className="card" style={{ padding: '0.75rem', borderRadius: '12px', maxHeight: '70vh', overflowY: 'auto' }}>
              {workers.map(worker => (
                <button
                  key={worker.id}
                  onClick={() => setSelectedWorker(worker)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.65rem', width: '100%',
                    padding: '0.65rem 0.75rem', borderRadius: '8px', border: 'none',
                    background: selectedWorker?.id === worker.id ? '#e8eaf6' : 'transparent',
                    cursor: 'pointer', textAlign: 'left', transition: 'var(--transition)',
                    color: selectedWorker?.id === worker.id ? 'var(--primary)' : 'var(--text-dark)',
                    fontWeight: selectedWorker?.id === worker.id ? '700' : '500',
                    fontSize: '0.875rem',
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)',
                    color: 'white', fontWeight: '700', fontSize: '0.75rem', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    {workerInitials(worker.user?.name)}
                  </div>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {worker.user?.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Right — detail cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {workers.map(worker => (
                <div
                  key={worker.id}
                  className="card"
                  style={{
                    borderRadius: '14px', padding: '1.5rem',
                    display: selectedWorker?.id === worker.id ? 'block' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    {/* Worker info */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                        <div style={{
                          width: '52px', height: '52px', borderRadius: '10px', background: 'var(--primary)',
                          color: 'white', fontWeight: '700', fontSize: '1.1rem',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                        }}>
                          {workerInitials(worker.user?.name)}
                        </div>
                        <div>
                          <h3 style={{ fontWeight: '700', fontSize: '1.05rem', color: 'var(--text-dark)', margin: 0 }}>
                            {worker.user?.name}
                          </h3>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                            {worker.user?.email}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.85rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <MapPin size={13} /> {worker.location}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <DollarSign size={13} /> Rs. {worker.pricePerHour}/hr
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                        {worker.skills?.map((skill, i) => (
                          <span key={i} className="skill-tag">{skill}</span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: '0.65rem' }}>
                        <button
                          onClick={() => toggleApproval(worker.id, true)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.55rem 1.25rem', borderRadius: '8px',
                            background: 'var(--success)', color: 'white',
                            border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem',
                            transition: 'var(--transition)'
                          }}
                        >
                          <CheckCircle size={15} /> Accept
                        </button>
                        <button
                          onClick={() => toggleApproval(worker.id, false)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.55rem 1.25rem', borderRadius: '8px',
                            background: 'transparent', color: 'var(--danger)',
                            border: '1.5px solid var(--danger)', cursor: 'pointer',
                            fontWeight: '600', fontSize: '0.875rem', transition: 'var(--transition)'
                          }}
                        >
                          <XCircle size={15} /> Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default WorkerApprovals;
