import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

import CustomerDashboard from './pages/CustomerDashboard';
import SearchWorkers from './pages/SearchWorkers';
import WorkerProfile from './pages/WorkerProfile';
import BookingForm from './pages/BookingForm';
import MyBookings from './pages/MyBookings';

import WorkerDashboard from './pages/WorkerDashboard';
import ProfileSetup from './pages/ProfileSetup';
import WorkerBookings from './pages/WorkerBookings';
import MyReviews from './pages/MyReviews';
import Chat from './pages/Chat';

import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import WorkerApprovals from './pages/admin/WorkerApprovals';
import ReviewModeration from './pages/admin/ReviewModeration';
import BookingManagement from './pages/admin/BookingManagement';
import Settings from './pages/Settings';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* CUSTOMER ROUTES */}
        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><SearchWorkers /></ProtectedRoute>} />
        <Route path="/workers/:id" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'WORKER', 'ADMIN']}><WorkerProfile /></ProtectedRoute>} />
        <Route path="/book/:workerId" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><BookingForm /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><MyBookings /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'WORKER', 'ADMIN']}><Settings /></ProtectedRoute>} />

        {/* WORKER ROUTES */}
        <Route path="/worker-dashboard" element={<ProtectedRoute allowedRoles={['WORKER']}><WorkerDashboard /></ProtectedRoute>} />
        <Route path="/profile-setup" element={<ProtectedRoute allowedRoles={['WORKER']}><ProfileSetup /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute allowedRoles={['WORKER']}><WorkerBookings /></ProtectedRoute>} />
        <Route path="/my-reviews" element={<ProtectedRoute allowedRoles={['WORKER']}><MyReviews /></ProtectedRoute>} />

        {/* SHARED — Chat accessible by both CUSTOMER and WORKER */}
        <Route path="/chat/:bookingId" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'WORKER']}><Chat /></ProtectedRoute>} />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['ADMIN']}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/workers" element={<ProtectedRoute allowedRoles={['ADMIN']}><WorkerApprovals /></ProtectedRoute>} />
        <Route path="/admin/reviews" element={<ProtectedRoute allowedRoles={['ADMIN']}><ReviewModeration /></ProtectedRoute>} />
        <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={['ADMIN']}><BookingManagement /></ProtectedRoute>} />

        <Route path="*" element={
          <div className="container py-12 text-center">
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontWeight: '800' }}>404</h2>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>The page you're looking for doesn't exist.</p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
