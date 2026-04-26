import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useToast } from '../../context/ToastContext';
import { Link } from 'react-router-dom';

const WorkerApprovals = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchWorkers = async () => {
    try {
      const { data } = await api.get('/api/admin/workers/pending');
      setWorkers(data);
    } catch (err) {
      addToast('Failed to load pending workers', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWorkers(); }, []);

  const toggleApproval = async (id, isApproved) => {
    try {
      await api.put(`/api/admin/workers/${id}/approve`, { isApproved });
      addToast(`Worker profile ${isApproved ? 'approved' : 'rejected'}`, 'success');
      fetchWorkers();
    } catch (err) {
      addToast('Failed to change approval status', 'error');
    }
  };

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-2xl m-0">Worker Approvals</h1>
        <Link to="/admin" className="btn btn-outline">Back to Admin</Link>
      </div>

      {loading ? (
        <p className="text-center py-12 text-muted">Loading pending profiles...</p>
      ) : workers.length === 0 ? (
        <div className="card text-center py-16 border-dashed shadow-none">
          <p className="text-lg text-muted">There are no pending worker profiles currently awaiting approval.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {workers.map(worker => (
            <div key={worker.id} className="card shadow-sm border-l-4" style={{ borderColor: 'var(--warning)' }}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xl font-bold mb-1">{worker.user?.name}</h3>
                  <p className="text-sm text-muted">
                    {worker.user?.email} | {worker.user?.phone}
                  </p>
                  
                  <div className="mt-4 flex gap-4 text-sm">
                     <div>
                       <strong>Location:</strong> {worker.location}
                     </div>
                     <div>
                       <strong>Rate:</strong> ${worker.pricePerHour}/hr
                     </div>
                  </div>
                  
                  <div className="mt-3 flex flex-wrap gap-2">
                    {worker.skills?.map((skill, index) => (
                      <span key={index} className="badge bg-gray-200 text-gray-800" style={{ backgroundColor: '#e5e7eb', color: '#1f2937' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                   <button onClick={() => toggleApproval(worker.id, true)} className="btn btn-success justify-center items-center py-2 px-6 shadow-sm">
                      Approve Profile
                   </button>
                   {/* In a real app we might have a rejection workflow. For now we just don't have an endpoint for that, or we set isApproved to false which does nothing immediately since they are already pending */}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkerApprovals;
