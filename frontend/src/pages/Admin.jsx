import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { CheckCircle, XCircle, UserX, UserCheck } from 'lucide-react';

const Admin = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [uRes, wRes] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/workers/pending')
        ]);
        setUsers(uRes.data);
        setWorkers(wRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user && user.role === 'ADMIN') {
      fetchData();
    }
  }, [user]);

  const toggleBlock = async (id, currentStatus) => {
    try {
      await api.put(`/admin/users/${id}/block`, { isBlocked: !currentStatus });
      setUsers(users.map(u => u.id === id ? { ...u, isBlocked: !currentStatus } : u));
    } catch (err) {
      console.error(err);
    }
  };

  const approveWorker = async (profileId) => {
    try {
      await api.put(`/admin/workers/${profileId}/approve`, { isApproved: true });
      // Remove from pending list
      setWorkers(workers.filter(w => w.id !== profileId));
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || user.role !== 'ADMIN') return <div className="container mt-4">Only administrators can access this page.</div>

  if (loading) return <div className="container mt-4">Loading admin data...</div>

  return (
    <div className="container mt-4 animate-fade-in">
      <h2 style={{ color: 'var(--primary)' }} className="mb-4">Admin Dashboard</h2>
      
      <div className="card mb-4">
        <h3 className="mb-4">Pending Worker Approvals</h3>
        {workers.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {workers.map(w => (
              <div key={w.id} className="flex justify-between items-center" style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                 <div>
                   <p style={{ fontWeight: '600' }}>{w.user?.name} ({w.user?.email})</p>
                   <p className="text-muted" style={{ fontSize: '0.9rem' }}>Skill: {w.skills} | Location: {w.location}</p>
                 </div>
                 <button className="btn btn-primary" style={{ padding: '0.4rem 1rem' }} onClick={() => approveWorker(w.id)}>
                   <CheckCircle size={16} style={{ marginRight: '0.4rem' }}/> Approve
                 </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">No workers are pending approval.</p>
        )}
      </div>

      <div className="card">
        <h3 className="mb-4">Registered Users</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              <th style={{ padding: '0.5rem' }}>Name</th>
              <th style={{ padding: '0.5rem' }}>Email</th>
              <th style={{ padding: '0.5rem' }}>Role</th>
              <th style={{ padding: '0.5rem' }}>Status</th>
              <th style={{ padding: '0.5rem' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 0.5rem' }}>{u.name}</td>
                <td style={{ padding: '1rem 0.5rem' }}>{u.email}</td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'white' }}>{u.role}</span>
                </td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <span className={`badge ${u.isBlocked ? 'badge-rejected' : 'badge-accepted'}`}>
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td style={{ padding: '1rem 0.5rem' }}>
                  <button 
                    className={`btn ${u.isBlocked ? 'btn-secondary' : 'btn-danger'}`} 
                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', display: 'flex', gap: '0.3rem' }}
                    onClick={() => toggleBlock(u.id, u.isBlocked)}
                  >
                    {u.isBlocked ? <UserCheck size={14}/> : <UserX size={14}/>}
                    {u.isBlocked ? 'Unblock' : 'Block'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
