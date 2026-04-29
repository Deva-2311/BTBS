import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute — Requires an authenticated user session.
 * If not logged in → redirects to /login.
 * Optionally pass requiredRole="admin" to also enforce role-based access.
 * Admin trying to access user pages → redirect /admin/dashboard.
 * Non-admin trying to access admin pages → redirect /login.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // While AuthContext is hydrating from localStorage, render nothing
  if (loading) return null;

  // Not logged in at all → send to unified login page
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but wrong role (e.g. regular user trying /admin/*)
  // Admins can access both admin and user routes (admin is a superset)
  if (requiredRole && user.role !== requiredRole) {
    // Allow admin to access user-protected routes (seat selection, booking, etc.)
    if (user.role === 'admin' && requiredRole === 'user') {
      return children;
    }
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
}
