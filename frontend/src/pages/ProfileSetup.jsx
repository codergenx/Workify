import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import { Camera, Plus, X } from 'lucide-react';

const PROFESSIONS = [
  'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner',
  'Mechanic', 'Gardner', 'Tutor', 'Chef', 'Driver', 'Other'
];

const ProfileSetup = () => {
  // Professional profile setup for workers
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [profileExists, setProfileExists] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [formData, setFormData] = useState({
    displayName: '',
    profession: PROFESSIONS[0],
    skills: [],
    description: '',
    pricePerHour: '',
    location: '',
    experience: '',
    fixedRate: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get(`/api/profiles/me`);
        if (data) {
          setProfileExists(true);
          setFormData({
            displayName: data.user?.name || '',
            profession: data.profession || PROFESSIONS[0],
            skills: Array.isArray(data.skills) ? data.skills : (data.skills ? data.skills.split(',').map(s => s.trim()) : []),
            description: data.description || '',
            pricePerHour: data.pricePerHour || '',
            location: data.location || '',
            experience: data.experience || '',
            fixedRate: data.fixedRate || ''
          });
        }
      } catch (err) {
        // Profile not yet created — safe to ignore
      } finally {
        setInitialLoad(false);
      }
    };
    fetchProfile();
  }, [user.id]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !formData.skills.includes(trimmed)) {
      setFormData({ ...formData, skills: [...formData.skills, trimmed] });
    }
    setNewSkill('');
  };

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.skills.length || !formData.location || !formData.pricePerHour) {
      addToast('Skills, location, and hourly rate are required', 'error');
      return;
    }

    setLoading(true);
    const payload = {
      skills: formData.skills,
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

  if (initialLoad) {
    return <div className="container py-12 text-center text-muted">Loading profile data…</div>;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar variant="worker" />
      <main className="dashboard-main">
        <div style={{ maxWidth: '750px', margin: '0 auto' }}>
          <h1 className="dashboard-title mb-8">Professional Profile Setup</h1>

          <div className="card" style={{ borderRadius: '16px', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <div className="avatar-upload-area">
                <Camera size={26} />
                <span>Upload Pic</span>
              </div>
              <div>
                <p style={{ fontWeight: '600', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>
                  {formData.displayName || user?.name || 'Your Name'}
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 0 }}>
                  Profile photo helps clients recognise you
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Display Name */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Display Name</label>
                <input
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  className="form-control-lg"
                  placeholder="Display Name"
                />
              </div>

              {/* Profession */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Profession</label>
                <select
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="form-control-lg"
                >
                  {PROFESSIONS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              {/* Skills */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Skills</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  {formData.skills.map(skill => (
                    <span key={skill} className="skill-tag" style={{ cursor: 'pointer', gap: '0.4rem' }}>
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--primary)', display: 'flex', alignItems: 'center' }}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    value={newSkill}
                    onChange={e => setNewSkill(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                    className="form-control-lg"
                    placeholder="Add a skill…"
                    style={{ flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    style={{
                      padding: '0 1rem', background: 'var(--primary)', color: 'white',
                      border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem',
                      fontWeight: '600', fontSize: '0.9rem'
                    }}
                  >
                    <Plus size={16} /> Add
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-control-lg"
                  placeholder="Tell clients about yourself, your experience, and the quality of your work…"
                  rows={4}
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Hourly Rate */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Rs. Hourly Rate</label>
                <input
                  type="number"
                  step="0.01"
                  name="pricePerHour"
                  value={formData.pricePerHour}
                  onChange={handleChange}
                  className="form-control-lg"
                  placeholder="e.g. 500"
                />
              </div>

              {/* Location */}
              <div className="form-group" style={{ marginBottom: '1.1rem' }}>
                <label className="form-label">Location / Service Area</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-control-lg"
                  placeholder="e.g. Karachi, Lahore"
                />
              </div>

              {/* Experience */}
              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">Experience (in years)</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-control-lg"
                  placeholder="e.g. 3"
                />
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn-submit" disabled={loading} style={{ flex: 1 }}>
                  {loading ? 'Saving…' : 'Save Profile'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/worker-dashboard')}
                  style={{
                    padding: '0.9rem 1.5rem', fontWeight: '600', fontSize: '0.95rem',
                    borderRadius: '10px', border: '1.5px solid var(--border)', background: 'white',
                    color: 'var(--text-dark)', cursor: 'pointer', transition: 'var(--transition)'
                  }}
                >
                  Dashboard
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfileSetup;
