import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" id="home-logo">
          <span className="brand-icon">🚌</span>
          <span className="brand-text">BTBS</span>
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/" id="nav-home">Home</Link>
        {user ? (
          <>
            <Link to="/search" id="nav-search">Search Buses</Link>
            {user.role === 'admin' ? (
              <>
                <Link to="/admin/dashboard" id="nav-admin">Dashboard</Link>
                <Link to="/admin/buses" id="nav-admin-buses">Buses</Link>
                <Link to="/admin/reports" id="nav-admin-reports">Reports</Link>
              </>
            ) : (
              <Link to="/bookings/history" id="nav-history">My Bookings</Link>
            )}
          </>
        ) : null}
      </div>

      <div className="nav-auth">
        {user ? (
          <>
            <span className="nav-user">👋 {user.name}</span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout} id="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline btn-sm" id="btn-login">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm" id="btn-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
