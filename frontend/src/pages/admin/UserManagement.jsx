import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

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

  return (
    <div className="container py-8">
      <h1 className="text-2xl mb-8 border-b pb-4">User Management</h1>
      {loading ? <p className="text-center py-12 text-muted">Loading users...</p> : (
        <div className="card shadow-md" style={{ overflowX: 'auto', padding: '1rem' }}>
          <table className="w-full text-left" style={{ borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th className="py-4 px-4 font-bold text-muted uppercase text-sm">Full Name</th>
                <th className="py-4 px-4 font-bold text-muted uppercase text-sm">Email Address</th>
                <th className="py-4 px-4 font-bold text-muted uppercase text-sm">Role</th>
                <th className="py-4 px-4 font-bold text-muted uppercase text-sm">Status</th>
                <th className="py-4 px-4 font-bold text-muted uppercase text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-4 font-bold">{u.name}</td>
                  <td className="py-4 px-4 text-muted">{u.email}</td>
                  <td className="py-4 px-4"><span className="badge" style={{ backgroundColor: '#e5e7eb', color: '#1f2937' }}>{u.role}</span></td>
                  <td className="py-4 px-4">
                    {u.isBlocked ? <span className="badge badge-rejected">Blocked</span> : <span className="badge badge-accepted">Active</span>}
                  </td>
                  <td className="py-4 px-4 text-right">
                    {u.role !== 'ADMIN' && (
                      <button onClick={() => toggleBlock(u.id, u.isBlocked)} className={`btn font-bold ${u.isBlocked ? 'btn-success' : 'btn-outline'}`} style={{ borderColor: u.isBlocked ? '' : 'var(--danger)', color: u.isBlocked ? '' : 'var(--danger)' }}>
                        {u.isBlocked ? 'Unblock' : 'Block User'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
