import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar py-4">
      <div className="container flex justify-between items-center">
        <Link to="/" className="navbar-brand">Workify</Link>
        <div className="nav-links flex items-center gap-4">
          {!user ? (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          ) : (
            <>
              <span className="text-sm text-muted hidden md:inline-block">Hello, {user.name}</span>
              {user.role === 'CUSTOMER' && (
                <>
                  <Link to="/dashboard" className="nav-link">Dashboard</Link>
                  <Link to="/search" className="nav-link">Find Workers</Link>
                  <Link to="/my-bookings" className="nav-link">My Bookings</Link>
                </>
              )}
              {user.role === 'WORKER' && (
                <>
                  <Link to="/worker-dashboard" className="nav-link">Dashboard</Link>
                  <Link to="/profile-setup" className="nav-link">Profile</Link>
                  <Link to="/bookings" className="nav-link">Requests</Link>
                  <Link to="/my-reviews" className="nav-link">Reviews</Link>
                </>
              )}
              {user.role === 'ADMIN' && (
                <>
                  <Link to="/admin" className="nav-link">Dashboard</Link>
                  <Link to="/admin/users" className="nav-link">Users</Link>
                  <Link to="/admin/workers" className="nav-link">Workers</Link>
                  <Link to="/admin/bookings" className="nav-link">Bookings</Link>
                  <Link to="/admin/reviews" className="nav-link">Reviews</Link>
                </>
              )}
              <button onClick={handleLogout} className="btn btn-outline" style={{ marginLeft: '1rem' }}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
