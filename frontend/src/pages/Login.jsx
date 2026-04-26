import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.user, data.token);
      addToast('Logged in successfully', 'success');
      
      if (data.user.role === 'CUSTOMER') navigate('/dashboard');
      else if (data.user.role === 'WORKER') navigate('/worker-dashboard');
      else if (data.user.role === 'ADMIN') navigate('/admin');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to login');
      addToast('Failed to login', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-8 flex justify-center items-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="card w-full" style={{ maxWidth: '400px' }}>
        <h2 className="text-2xl text-center mb-6">Login to Workify</h2>
        
        {error && <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" placeholder="john@example.com" />
          </div>
          <div className="form-group mb-6">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="form-control" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary w-full text-center py-2 text-lg flex justify-center">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <p className="text-center mt-6 text-sm">
          Don't have an account? <Link to="/register" className="font-bold">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
