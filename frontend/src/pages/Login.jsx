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
    <div className="auth-page">
      <div className="auth-form-wrap">
        <h2>Welcome Back</h2>

        {error && (
          <div style={{
            backgroundColor: '#fee2e2', color: '#b91c1c',
            padding: '0.75rem 1rem', borderRadius: '8px',
            marginBottom: '1.25rem', fontSize: '0.875rem'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="form-control-lg"
              placeholder="Email Address"
              autoComplete="email"
            />
          </div>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="form-control-lg"
              placeholder="Password"
              autoComplete="current-password"
            />
          </div>
          <button id="login-submit" type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
