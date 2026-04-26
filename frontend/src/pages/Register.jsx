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
    <div className="container py-8 flex justify-center items-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="card w-full" style={{ maxWidth: '500px' }}>
        <h2 className="text-2xl text-center mb-6">Create an Account</h2>
        
        {error && <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="form-group mb-2 md:col-span-2" style={{ gridColumn: '1 / -1' }}>
               <label className="form-label">I want to...</label>
               <select name="role" value={formData.role} onChange={handleChange} className="form-control p-2">
                 <option value="CUSTOMER">Hire professionals (Customer)</option>
                 <option value="WORKER">Find work (Worker)</option>
               </select>
             </div>
             
             <div className="form-group mb-2 md:col-span-2" style={{ gridColumn: '1 / -1' }}>
               <label className="form-label">Full Name</label>
               <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" />
             </div>
             
             <div className="form-group mb-2 md:col-span-2" style={{ gridColumn: '1 / -1' }}>
               <label className="form-label">Email</label>
               <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" />
             </div>
             
             <div className="form-group mb-2 md:col-span-2" style={{ gridColumn: '1 / -1' }}>
               <label className="form-label">Phone Number</label>
               <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="form-control" />
             </div>

             <div className="form-group mb-2">
               <label className="form-label">Password</label>
               <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control" placeholder="Min 8 chars" />
             </div>
             
             <div className="form-group mb-6">
               <label className="form-label">Confirm Password</label>
               <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="form-control" />
             </div>
          </div>
          
          <button type="submit" disabled={loading} className="btn btn-primary w-full text-center py-2 text-lg mt-2 justify-center">
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>
        
        <p className="text-center mt-6 text-sm">
          Already have an account? <Link to="/login" className="font-bold">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
