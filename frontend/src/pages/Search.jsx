import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Search as SearchIcon, Star, MapPin, Briefcase } from 'lucide-react';

const Search = () => {
  const [workers, setWorkers] = useState([]);
  const [skill, setSkill] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWorkers = async (searchParams = {}) => {
    setLoading(true);
    try {
      const q = new URLSearchParams(searchParams).toString();
      const res = await api.get(`/profiles${q ? `?${q}` : ''}`);
      setWorkers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWorkers({ skill, location });
  };

  return (
    <div className="container mt-4 animate-fade-in">
      <h2 style={{ color: 'var(--primary)' }} className="mb-4">Find a Professional</h2>
      
      <div className="card mb-4">
        <form className="flex gap-4 items-center" style={{ flexWrap: 'wrap' }} onSubmit={handleSearch}>
          <div style={{ flex: 1, minWidth: '200px', display: 'flex', position: 'relative' }}>
             <Briefcase size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
             <input 
               type="text" 
               placeholder="Skill (e.g. Plumbing)" 
               className="input-field" 
               style={{ paddingLeft: '2.5rem' }}
               value={skill}
               onChange={(e) => setSkill(e.target.value)}
             />
          </div>
          <div style={{ flex: 1, minWidth: '200px', display: 'flex', position: 'relative' }}>
             <MapPin size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
             <input 
               type="text" 
               placeholder="Location (e.g. NY)" 
               className="input-field" 
               style={{ paddingLeft: '2.5rem' }}
               value={location}
               onChange={(e) => setLocation(e.target.value)}
             />
          </div>
          <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', whiteSpace: 'nowrap' }}>
            <SearchIcon size={18} /> Search
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {loading ? (
          <p>Loading professionals...</p>
        ) : workers.length > 0 ? (
          workers.map(w => (
            <div key={w.id} className="card">
              <div className="flex justify-between items-center mb-4">
                 <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{w.user.name}</h3>
                 <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'white' }}>{w.skill}</span>
              </div>
              <p className="text-muted flex gap-2 items-center mb-2">
                <MapPin size={16} /> {w.location || 'Remote'}
              </p>
              <p className="text-muted flex gap-2 items-center mb-4">
                <Star size={16} color="var(--secondary)" fill="var(--secondary)" /> 
                {w.rating ? parseFloat(w.rating).toFixed(1) : 'New'} 
              </p>
              <div className="flex justify-between items-center mt-4" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <span style={{ fontWeight: '600', color: 'var(--primary)' }}>${w.hourlyRate}/hr</span>
                <button className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Book Now</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No professionals found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
