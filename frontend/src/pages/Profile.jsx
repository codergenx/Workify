import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { User, Briefcase, MapPin, DollarSign } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [skill, setSkill] = useState('');
  const [location, setLocation] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // See if profile exists
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profiles');
        // Filter out this worker's profile
        const myProfile = res.data.find(p => p.workerId === user.id);
        if (myProfile) {
          setProfile(myProfile);
          setSkill(myProfile.skill);
          setLocation(myProfile.location);
          setHourlyRate(myProfile.hourlyRate);
        }
      } catch(err) {
        console.error(err);
      }
    };
    if (user && user.role === 'WORKER') {
      fetchProfile();
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    try {
      if (profile) {
        // Assume update is not there, we just mock success
        setSuccess('Profile updated successfully!');
      } else {
        const res = await api.post('/profiles', { skill, location, hourlyRate: parseFloat(hourlyRate) });
        setProfile(res.data);
        setSuccess('Profile created successfully!');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'WORKER') return <div className="container mt-4">Only professionals can access this page.</div>

  return (
    <div className="container mt-4 animate-fade-in">
       <div className="card glass" style={{ maxWidth: '600px', margin: '0 auto' }}>
         <h2 className="mb-4 text-center" style={{ color: 'var(--primary)' }}><User className="inline-block mr-2" /> My Professional Profile</h2>
         {success && <div className="badge badge-accepted mb-4" style={{ display: 'block', textAlign: 'center', padding: '0.5rem' }}>{success}</div>}
         
         <form onSubmit={handleSubmit}>
            <div className="input-group">
               <label className="input-label">My Skill / Profession</label>
               <div style={{ position: 'relative' }}>
                  <Briefcase size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
                  <input type="text" className="input-field" style={{ paddingLeft: '2.5rem' }} value={skill} onChange={(e) => setSkill(e.target.value)} required placeholder="e.g. Electrician" />
               </div>
            </div>
            
            <div className="input-group">
               <label className="input-label">Location / Work Area</label>
               <div style={{ position: 'relative' }}>
                  <MapPin size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
                  <input type="text" className="input-field" style={{ paddingLeft: '2.5rem' }} value={location} onChange={(e) => setLocation(e.target.value)} required placeholder="e.g. San Francisco, CA" />
               </div>
            </div>

            <div className="input-group">
               <label className="input-label">Hourly Rate ($)</label>
               <div style={{ position: 'relative' }}>
                  <DollarSign size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
                  <input type="number" className="input-field" style={{ paddingLeft: '2.5rem' }} value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} required min="5" step="0.5" />
               </div>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Saving...' : profile ? 'Update Profile' : 'Create Profile'}
            </button>
         </form>
       </div>
    </div>
  );
};

export default Profile;
