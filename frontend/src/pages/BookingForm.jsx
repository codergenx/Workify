import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const BookingForm = () => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState({
    serviceDate: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.serviceDate) {
      setError('Please select a service date');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await api.post('/api/bookings', {
        workerId: parseInt(workerId), 
        serviceDate: new Date(formData.serviceDate).toISOString(),
        message: formData.message
      });
      addToast('Booking request sent successfully!', 'success');
      navigate('/my-bookings');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit booking request');
      addToast('Failed to book', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-8 flex justify-center items-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="card w-full shadow-lg" style={{ maxWidth: '600px' }}>
        <h2 className="text-2xl mb-6 text-center border-b pb-4">Request a Service</h2>
        
        {error && <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-5">
            <label className="form-label font-bold text-lg mb-2">When do you need the service?</label>
            <input 
              type="date" 
              name="serviceDate" 
              className="form-control p-3 text-lg" 
              value={formData.serviceDate} 
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <div className="form-group mb-8">
            <label className="form-label font-bold text-lg mb-2">Job Details</label>
            <p className="text-sm text-muted mb-2">Describe what needs to be done. Include any relevant details or questions for the professional.</p>
            <textarea 
              name="message" 
              className="form-control text-base" 
              rows="6" 
              placeholder="e.g., I need a leaky pipe fixed under the kitchen sink..." 
              value={formData.message} 
              onChange={handleChange}
            ></textarea>
          </div>
          
          <div className="flex gap-4">
            <button type="button" onClick={() => navigate(-1)} className="btn btn-outline flex-1 py-3 text-lg justify-center" disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary flex-1 py-3 text-lg justify-center" disabled={loading}>
              {loading ? 'Submitting...' : 'Send Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
