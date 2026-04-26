import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="container py-8">
      <h1 className="text-2xl mb-8 border-b pb-4">Global Administration Panel</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card hover:shadow-lg transition">
          <h3 className="text-xl mb-2 font-bold text-primary">User Management</h3>
          <p className="text-muted mb-6 h-12">Monitor user accounts across the platform. Block problematic entities to maintain community standards.</p>
          <Link to="/admin/users" className="btn btn-primary w-full py-3 justify-center text-lg">Manage Accounts</Link>
        </div>
        
        <div className="card hover:shadow-lg transition">
          <h3 className="text-xl mb-2 font-bold text-primary">Worker Approvals</h3>
          <p className="text-muted mb-6 h-12">Review newly created worker profiles. Approve legitimate profiles to make them visible in marketplace searches.</p>
          <Link to="/admin/workers" className="btn btn-primary w-full py-3 justify-center text-lg">Pending Queues</Link>
        </div>
        
        <div className="card hover:shadow-lg transition">
          <h3 className="text-xl mb-2 font-bold text-primary">Booking Auditing</h3>
          <p className="text-muted mb-6 h-12">Oversee all marketplace transactions. Hide or permanently delete fraudulent or explicitly problematic bookings.</p>
          <Link to="/admin/bookings" className="btn btn-primary w-full py-3 justify-center text-lg">Transaction Log</Link>
        </div>
        
        <div className="card hover:shadow-lg transition">
          <h3 className="text-xl mb-2 font-bold text-primary">Review Moderation</h3>
          <p className="text-muted mb-6 h-12">Moderate community feedback. Manage visibility of reviews or take down abusive comments and spam.</p>
          <Link to="/admin/reviews" className="btn btn-primary w-full py-3 justify-center text-lg">Action Feedback</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
