import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: location.state?.role || 'CUSTOMER'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.phone) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      await api.post('/api/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: formData.role
      });
      addToast('Registration successful! Please login.', 'success');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register');
      addToast('Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form-wrap" style={{ maxWidth: '440px' }}>
        <h2>Create Your Account</h2>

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
          {/* Role selector — kept for existing validation logic */}
          <div className="form-group">
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="form-control-lg"
              id="register-role"
            >
              <option value="CUSTOMER">I want to hire professionals (Customer)</option>
              <option value="WORKER">I want to find work (Worker)</option>
            </select>
          </div>

          <div className="form-group">
            <input
              id="register-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control-lg"
              placeholder="Full Name"
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <input
              id="register-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control-lg"
              placeholder="Email Address"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <input
              id="register-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control-lg"
              placeholder="Password (min 8 characters)"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <input
              id="register-confirm-password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-control-lg"
              placeholder="Confirm Password"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <input
              id="register-phone"
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control-lg"
              placeholder="Phone Number"
              autoComplete="tel"
            />
          </div>

          <button id="register-submit" type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
