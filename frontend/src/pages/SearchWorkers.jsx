import { useState, useEffect } from 'react';
import api from '../api/axios';
import WorkerCard from '../components/WorkerCard';
import Sidebar from '../components/Sidebar';

const SearchWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skillFilter, setSkillFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  const fetchWorkers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (skillFilter) params.append('skill', skillFilter);
      if (locationFilter) params.append('location', locationFilter);
      
      const { data } = await api.get(`/api/profiles?${params.toString()}`);
      setWorkers(data);
    } catch (err) {
      console.error('Failed to fetch workers', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchWorkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWorkers();
  };

  return (
    <div className="dashboard-layout">
      <Sidebar variant="customer" />
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">Find Professionals</h1>
        </div>
      
      <div className="card mb-8">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="form-label">Skill / Service</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. Plumbing, Electrician" 
              value={skillFilter} 
              onChange={e => setSkillFilter(e.target.value)} 
            />
          </div>
          <div>
            <label className="form-label">Location</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. New York, London" 
              value={locationFilter} 
              onChange={e => setLocationFilter(e.target.value)} 
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary w-full justify-center" style={{ padding: '0.5rem', height: '36px' }}>
              Search
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading professionals...</div>
      ) : workers.length === 0 ? (
        <div className="text-center py-12 card border-dashed" style={{ borderStyle: 'dashed' }}>
          <h3 className="text-lg text-muted m-0">No professional workers found matching your criteria.</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workers.map(worker => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      )}
      </main>
    </div>
  );
};

export default SearchWorkers;
