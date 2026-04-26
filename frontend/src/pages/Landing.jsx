import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="container py-8">
      <div className="card text-center my-8" style={{ padding: '5rem 2rem', backgroundColor: 'var(--primary)', color: 'white', border: 'none', borderRadius: '1rem' }}>
        <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem' }}>Workify Marketplace</h1>
        <p style={{ color: '#e0e7ff', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Connect with trusted, top-rated local professionals for any job, big or small. Book instantly and securely.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/register" state={{ role: 'CUSTOMER' }} className="btn btn-secondary text-lg" style={{ padding: '0.75rem 2.5rem', borderRadius: '9999px' }}>
            Find Workers
          </Link>
          <Link to="/register" state={{ role: 'WORKER' }} className="btn btn-outline text-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)', padding: '0.75rem 2.5rem', borderRadius: '9999px' }}>
            Register as Worker
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 mt-12 gap-8">
        <div className="card text-center card-hover">
          <div style={{ backgroundColor: '#e0f2fe', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#0284c7' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 className="text-xl mb-2">Trusted Professionals</h3>
          <p className="text-sm">All workers are vetted and reviewed by our community to ensure quality.</p>
        </div>
        <div className="card text-center card-hover">
          <div style={{ backgroundColor: '#dcfce7', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#16a34a' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <h3 className="text-xl mb-2">Transparent Pricing</h3>
          <p className="text-sm">See hourly and fixed rates upfront before you book any service.</p>
        </div>
        <div className="card text-center card-hover">
          <div style={{ backgroundColor: '#fef3c7', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#d97706' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <h3 className="text-xl mb-2">Secure Bookings</h3>
          <p className="text-sm">Manage your schedules, requests, and jobs safely in one dashboard.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
