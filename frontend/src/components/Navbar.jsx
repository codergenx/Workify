import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Left — hamburger */}
        <div className="navbar-left">
          <button
            className="hamburger-btn"
            aria-label="Menu"
            onClick={() => document.dispatchEvent(new CustomEvent('toggle-sidebar'))}
          >
            <Menu size={24} />
          </button>
          {user && (
            <div className="nav-links" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginLeft: '0.5rem' }}>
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
            </div>
          )}
        </div>

        {/* Center — brand */}
        <div className="navbar-center">
          <Link to="/" className="navbar-brand">WORKIFY</Link>
        </div>

        {/* Right — auth buttons or avatar */}
        <div className="navbar-right">
          {!user ? (
            <>
              <Link to="/login" className="btn-nav-outline">LOGIN</Link>
              <Link to="/register" className="btn-nav-filled">REGISTER</Link>
            </>
          ) : (
            <>
              <button onClick={handleLogout} className="btn-nav-outline">Logout</button>
              <div className="avatar-circle" title={user.name}>{initials}</div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
