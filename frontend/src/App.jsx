import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Public pages
import Home             from './pages/Home';
import Register         from './pages/Register';
import Login            from './pages/Login';

import SearchBuses      from './pages/SearchBuses';
import BusList          from './pages/BusList';

// User-authenticated pages
import SeatSelection    from './pages/SeatSelection';
import PassengerDetails from './pages/PassengerDetails';
import Payment          from './pages/Payment';
import BookingConfirmation from './pages/BookingConfirmation';
import BookingHistory   from './pages/BookingHistory';
import TicketDetails    from './pages/TicketDetails';

// Admin-only pages
import AdminDashboard       from './pages/admin/AdminDashboard';
import ManageBuses          from './pages/admin/ManageBuses';
import ManageRoutes         from './pages/admin/ManageRoutes';
import ManageSchedules      from './pages/admin/ManageSchedules';
import AdminReports         from './pages/admin/AdminReports';
import PassengerIntelligence from './pages/admin/PassengerIntelligence';
import UserManagement          from './pages/admin/UserManagement';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>

        {/* ── Public Routes ──────────────────────────────────── */}
        <Route path="/"            element={<Home />} />
        <Route path="/register"    element={<Register />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/admin/login" element={<Navigate to="/login" replace />} />
        <Route path="/search"      element={<SearchBuses />} />
        <Route path="/buses"       element={<BusList />} />

        {/* ── User Protected Routes (must be logged in as user) ── */}
        <Route path="/seats/:scheduleId" element={
          <ProtectedRoute requiredRole="user"><SeatSelection /></ProtectedRoute>
        } />
        <Route path="/passengers" element={
          <ProtectedRoute requiredRole="user"><PassengerDetails /></ProtectedRoute>
        } />
        <Route path="/payment" element={
          <ProtectedRoute requiredRole="user"><Payment /></ProtectedRoute>
        } />
        <Route path="/confirmation/:bookingId" element={
          <ProtectedRoute requiredRole="user"><BookingConfirmation /></ProtectedRoute>
        } />
        <Route path="/bookings/history" element={
          <ProtectedRoute requiredRole="user"><BookingHistory /></ProtectedRoute>
        } />
        <Route path="/ticket/:bookingId" element={
          <ProtectedRoute requiredRole="user"><TicketDetails /></ProtectedRoute>
        } />

        {/* ── Admin Protected Routes (must be logged in as admin) ── */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/buses" element={
          <ProtectedRoute requiredRole="admin"><ManageBuses /></ProtectedRoute>
        } />
        <Route path="/admin/routes" element={
          <ProtectedRoute requiredRole="admin"><ManageRoutes /></ProtectedRoute>
        } />
        <Route path="/admin/schedules" element={
          <ProtectedRoute requiredRole="admin"><ManageSchedules /></ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute requiredRole="admin"><AdminReports /></ProtectedRoute>
        } />
        <Route path="/admin/bookings" element={
          <ProtectedRoute requiredRole="admin"><PassengerIntelligence /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute requiredRole="admin"><UserManagement /></ProtectedRoute>
        } />

        {/* ── Catch-all → Home ──────────────────────────────── */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </AuthProvider>
  );
}
