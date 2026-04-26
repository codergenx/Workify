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

import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import WorkerApprovals from './pages/admin/WorkerApprovals';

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
        <Route path="/workers/:id" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><WorkerProfile /></ProtectedRoute>} />
        <Route path="/book/:workerId" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><BookingForm /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><MyBookings /></ProtectedRoute>} />

        {/* WORKER ROUTES */}
        <Route path="/worker-dashboard" element={<ProtectedRoute allowedRoles={['WORKER']}><WorkerDashboard /></ProtectedRoute>} />
        <Route path="/profile-setup" element={<ProtectedRoute allowedRoles={['WORKER']}><ProfileSetup /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute allowedRoles={['WORKER']}><WorkerBookings /></ProtectedRoute>} />
        <Route path="/my-reviews" element={<ProtectedRoute allowedRoles={['WORKER']}><MyReviews /></ProtectedRoute>} />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['ADMIN']}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/workers" element={<ProtectedRoute allowedRoles={['ADMIN']}><WorkerApprovals /></ProtectedRoute>} />

        <Route path="*" element={
          <div className="container py-24 text-center">
            <h2 className="text-4xl text-primary font-bold mb-4">404</h2>
            <p className="text-xl text-muted">The page you're looking for doesn't exist.</p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
