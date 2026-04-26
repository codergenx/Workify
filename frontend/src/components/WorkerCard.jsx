import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const WorkerCard = ({ worker }) => {
  return (
    <div className="card card-hover flex flex-col justify-between h-full" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flexGrow: 1 }}>
        <h3 className="text-xl mb-1">{worker.user?.name || 'Worker'}</h3>
        <p className="text-sm text-muted">{worker.location}</p>
        
        <div className="mt-4">
          <p className="text-sm font-bold mb-2">Skills</p>
          <div className="flex" style={{ flexWrap: 'wrap', gap: '8px' }}>
            {worker.skills?.map((skill, index) => (
              <span key={index} className="badge" style={{ backgroundColor: '#e5e7eb', color: '#374151' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <p className="font-bold text-primary">
            ${worker.pricePerHour}/hr
          </p>
          {(worker.averageRating || worker.reviewCount > 0) ? (
             <div className="flex items-center gap-2">
               <StarRating rating={Math.round(worker.averageRating || 0)} maxStars={5} />
               <span className="text-sm text-muted">({worker.reviewCount || 0})</span>
             </div>
          ) : (
            <span className="text-sm text-muted">No reviews yet</span>
          )}
        </div>
      </div>
      
      <div className="mt-6 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        <Link to={`/workers/${worker.id}`} className="btn btn-primary w-full text-center" style={{ display: 'block' }}>
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default WorkerCard;
