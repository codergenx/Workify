import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, User, CalendarCheck, Briefcase, DollarSign,
  LogOut, Users, UserCheck, BookOpen, Star, Settings
} from 'lucide-react';

const workerLinks = [
  { to: '/worker-dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile-setup',    label: 'My Profile',  icon: User },
  { to: '/bookings',         label: 'My Bookings', icon: CalendarCheck },
  { to: '/my-reviews',       label: 'Performance', icon: Star },
  { to: '/settings',         label: 'Settings',    icon: Settings },
];

const customerLinks = [
  { to: '/dashboard',   label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/search',      label: 'Find Workers', icon: Users },
  { to: '/my-bookings', label: 'My Bookings',  icon: CalendarCheck },
  { to: '/settings',    label: 'Settings',     icon: Settings },
];

const adminLinks = [
  { to: '/admin',          label: 'Dashboard',        icon: LayoutDashboard },
  { to: '/admin/workers',  label: 'Worker Approval',  icon: UserCheck },
  { to: '/admin/users',    label: 'User Management',  icon: Users },
  { to: '/admin/bookings', label: 'Booking Management', icon: BookOpen },
  { to: '/admin/reviews',  label: 'Review Moderation', icon: Star },
  { to: '/settings',       label: 'Settings',          icon: Settings },
];

const Sidebar = ({ variant = 'worker' }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const toggle = () => setIsOpen(prev => !prev);
    document.addEventListener('toggle-sidebar', toggle);
    return () => document.removeEventListener('toggle-sidebar', toggle);
  }, []);

  const links = variant === 'admin' ? adminLinks : (variant === 'customer' ? customerLinks : workerLinks);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setIsOpen(false)} 
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 90 }} 
        />
      )}
      <aside className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo">WORKIFY</div>
        <nav className="sidebar-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to + label}
              to={to}
              onClick={() => setIsOpen(false)}
              className={`sidebar-link${location.pathname === to ? ' active' : ''}`}
            >
            <Icon size={17} />
            {label}
          </Link>
        ))}
        <div className="sidebar-spacer" />
        <button className="sidebar-link logout" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </nav>
    </aside>
    </>
  );
};

export default Sidebar;
