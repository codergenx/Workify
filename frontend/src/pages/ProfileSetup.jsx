import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ProfileSetup = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [profileExists, setProfileExists] = useState(false);
  
  const [formData, setFormData] = useState({
    skills: '', 
    location: '',
    pricePerHour: '',
    fixedRate: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get(`/api/profiles/me`);
        if (data) {
          setProfileExists(true);
          setFormData({
            skills: data.skills.join(', '),
            location: data.location || '',
            pricePerHour: data.pricePerHour || '',
            fixedRate: data.fixedRate || ''
          });
        }
      } catch (err) {
        // Safe to ignore, profile not set up yet
      } finally {
        setInitialLoad(false);
      }
    };
    fetchProfile();
  }, [user.id]);

  const handleChange = e => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.skills || !formData.location || !formData.pricePerHour) {
      addToast('Skills, location, and hourly rate are required', 'error');
      return;
    }

    setLoading(true);
    const payload = {
      skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
      location: formData.location,
      pricePerHour: parseFloat(formData.pricePerHour),
      fixedRate: formData.fixedRate ? parseFloat(formData.fixedRate) : null
    };

    try {
      if (profileExists) {
        await api.put('/api/profiles', payload);
        addToast('Profile updated successfully!', 'success');
      } else {
        await api.post('/api/profiles', payload);
        addToast('Profile created successfully!', 'success');
        setProfileExists(true);
      }
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to save profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoad) return <div className="container py-12 text-center text-muted">Loading profile data...</div>;

  return (
    <div className="container py-8">
      <div className="card shadow-md" style={{ maxWidth: '750px', margin: '0 auto' }}>
        <h1 className="text-2xl mb-6 border-b pb-4">{profileExists ? 'Edit Your Professional Profile' : 'Setup Your Profile to Start Earning'}</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-6">
             <label className="form-label font-bold text-lg">Skills & Services</label>
             <p className="text-sm text-muted mb-2">List the services you intend to offer. Separate them using commas.</p>
             <input type="text" name="skills" value={formData.skills} onChange={handleChange} className="form-control" placeholder="e.g. Plumbing, Leak Repair, Pipe Installation" />
          </div>
          
          <div className="form-group mb-6">
             <label className="form-label font-bold text-lg">Work Location</label>
             <p className="text-sm text-muted mb-2">City or region where you operate.</p>
             <input type="text" name="location" value={formData.location} onChange={handleChange} className="form-control" placeholder="e.g. Brooklyn, NY" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <div className="form-group">
               <label className="form-label font-bold text-lg text-primary">Hourly Rate ($)</label>
               <input type="number" step="0.01" name="pricePerHour" value={formData.pricePerHour} onChange={handleChange} className="form-control" placeholder="e.g. 50" />
            </div>
            <div className="form-group">
               <label className="form-label font-bold text-lg flex items-center gap-2">
                 Fixed Rate ($) <span className="text-sm font-normal text-muted italic">(Optional)</span>
               </label>
               <input type="number" step="0.01" name="fixedRate" value={formData.fixedRate} onChange={handleChange} className="form-control" placeholder="e.g. 150" />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary w-full py-4 text-xl font-bold justify-center" disabled={loading}>
            {loading ? 'Saving Changes...' : 'Save Profile Details'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
