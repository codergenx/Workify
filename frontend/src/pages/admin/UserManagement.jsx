import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import { Users, ShieldCheck, ShieldOff, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const { addToast } = useToast();
  const { user: adminUser } = useAuth();

  const initials = adminUser?.name
    ? adminUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AD';

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/api/admin/users');
      setUsers(data);
    } catch (err) {
      addToast('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const toggleBlock = async (id, currentStatus) => {
    try {
      await api.put(`/api/admin/users/${id}/block`, { isBlocked: !currentStatus });
      addToast(`User ${currentStatus ? 'unblocked' : 'blocked'} successfully`, 'success');
      fetchUsers();
    } catch (err) {
      addToast('Failed to update user status', 'error');
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await api.delete(`/api/admin/users/${id}`);
      addToast('User deleted from database', 'success');
      fetchUsers();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to delete user', 'error');
    }
  };

  const userInitials = (name) =>
    name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  const filtered = users.filter(u => {
    // 1) Filter by activeTab
    let matchTab = false;
    if (activeTab === 'all') matchTab = true;
    else if (activeTab === 'blocked') matchTab = u.isBlocked === true;
    else matchTab = u.role === activeTab.toUpperCase();

    // 2) Filter by search
    const matchSearch = !search ||
      (u.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.email || '').toLowerCase().includes(search.toLowerCase());

    return matchTab && matchSearch;
  });

  const blocked = users.filter(u => u.isBlocked).length;
  const active = users.filter(u => !u.isBlocked).length;

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="dashboard-layout">
      {/* User Details Modal */}
      {selectedUser && (
        <>
          <div className="sidebar-overlay" onClick={() => setSelectedUser(null)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1100 }} />
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'white', borderRadius: '16px', padding: '2rem', zIndex: 1101,
            width: '90%', maxWidth: '500px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', color: 'var(--primary)' }}>User Details</h3>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div className="data-card-avatar" style={{ width: 64, height: 64, fontSize: '1.5rem' }}>
                {userInitials(selectedUser.name)}
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.2rem' }}>{selectedUser.name}</h4>
                <div style={{ color: 'var(--text-muted)' }}>{selectedUser.email}</div>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
              <tbody>
                <tr><td style={{ padding: '0.5rem 0', fontWeight: 'bold' }}>Role:</td><td>{selectedUser.role}</td></tr>
                <tr><td style={{ padding: '0.5rem 0', fontWeight: 'bold' }}>Status:</td><td>
                  <span className={`badge ${selectedUser.isBlocked ? 'badge-rejected' : 'badge-accepted'}`}>
                    {selectedUser.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td></tr>
                <tr><td style={{ padding: '0.5rem 0', fontWeight: 'bold' }}>Joined:</td><td>{formatDate(selectedUser.createdAt)}</td></tr>
              </tbody>
            </table>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button className="btn-sm-outline" onClick={() => setSelectedUser(null)}>Close</button>
              {selectedUser.role === 'WORKER' && (
                <Link to={`/workers/${selectedUser.id}`} className="btn-sm-outline" style={{ borderColor: 'var(--primary)', color: 'var(--primary)', textDecoration: 'none' }}>
                  View Public Profile
                </Link>
              )}
            </div>
          </div>
        </>
      )}

      <Sidebar variant="admin" />

      <main className="dashboard-main">
        {/* Admin top bar */}
        <div className="admin-topbar">
          <h2 className="admin-topbar-title">Workify Admin</h2>
          <div className="avatar-circle" title={adminUser?.name}>{initials}</div>
        </div>

        <h1 className="dashboard-title" style={{ marginBottom: '1.5rem' }}>User Management</h1>

        {/* Stat cards */}
        <div className="stat-cards-row">
          <div className="stat-card">
            <div style={{ color: '#3b82f6', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <Users size={24} />
            </div>
            <div className="stat-card-number">{users.length}</div>
            <div className="stat-card-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#10b981', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <ShieldCheck size={24} />
            </div>
            <div className="stat-card-number">{active}</div>
            <div className="stat-card-label">Active Users</div>
          </div>
          <div className="stat-card">
            <div style={{ color: '#ef4444', marginBottom: '0.4rem', display: 'flex', justifyContent: 'center' }}>
              <ShieldOff size={24} />
            </div>
            <div className="stat-card-number">{blocked}</div>
            <div className="stat-card-label">Blocked Users</div>
          </div>
        </div>

        {/* Search bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ position: 'relative', maxWidth: '360px' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search users…"
              style={{
                width: '100%', paddingLeft: '2.25rem', padding: '0.65rem 0.85rem 0.65rem 2.25rem',
                border: '1.5px solid var(--border)', borderRadius: '9999px',
                fontFamily: 'inherit', fontSize: '0.875rem', outline: 'none', background: 'white',
                transition: 'var(--transition)'
              }}
            />
          </div>
        </div>

        {/* Tab filters */}
        <div className="tab-bar">
          {['all', 'worker', 'customer', 'blocked'].map(tab => (
            <button
              key={tab}
              className={`tab-btn${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Users
            </button>
          ))}
        </div>

        {/* User cards */}
        {loading ? (
          <p className="text-muted text-center" style={{ paddingTop: '3rem' }}>Loading users…</p>
        ) : filtered.length === 0 ? (
          <p className="text-muted text-center" style={{ paddingTop: '3rem' }}>No users found.</p>
        ) : (
          <div>
            {filtered.map(u => (
              <div key={u.id} className="data-card">
                <div className="data-card-avatar">{userInitials(u.name)}</div>
                <div className="data-card-body">
                  <div className="data-card-name">{u.name}</div>
                  <div className="data-card-meta">
                    {u.email} &nbsp;·&nbsp;
                    Joined {formatDate(u.createdAt)} &nbsp;·&nbsp;
                    <span style={{ color: u.role === 'WORKER' ? 'var(--primary)' : '#10b981', fontWeight: '600' }}>
                      {u.role}
                    </span>
                  </div>
                </div>
                <div style={{ marginRight: '0.5rem' }}>
                  <span className={`badge ${u.isBlocked ? 'badge-rejected' : 'badge-accepted'}`}>
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </div>
                {u.role !== 'ADMIN' && (
                  <div className="data-card-actions">
                    <button className="btn-sm-outline" onClick={() => setSelectedUser(u)}>View</button>
                    <button
                      onClick={() => toggleBlock(u.id, u.isBlocked)}
                      className={u.isBlocked ? 'btn-sm-success' : 'btn-sm-danger'}
                    >
                      {u.isBlocked ? 'Unblock' : 'Block'}
                    </button>
                    <button 
                      onClick={() => {
                        if (window.confirm('Absolutely delete this user? This cannot be undone.')) {
                          handleDeleteUser(u.id);
                        }
                      }}
                      className="btn-sm-danger"
                      style={{ background: '#7f1d1d' }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default UserManagement;
