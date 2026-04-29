import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut, LayoutDashboard, History, Menu, Search, Navigation, UserCircle, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Logo } from './ui';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-2xl border-b border-outline-variant/5">
      <div className="flex justify-between items-center h-24 px-8 md:px-16 max-w-[1600px] mx-auto w-full">
        {/* Brand */}
        <Link to="/" className="flex items-center group">
          <Logo size="sm" className="transition-transform group-hover:scale-105" />
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-12">
          <Link to="/" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all">
            Home
          </Link>
          
          {user && user.role === 'admin' ? (
            <>
              <Link to="/admin/dashboard" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all flex items-center gap-2.5">
                <LayoutDashboard size={14} strokeWidth={2.5} /> Control Center
              </Link>
              <Link to="/admin/buses" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all">
                The Fleet
              </Link>
              <Link to="/admin/routes" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all">
                Corridors
              </Link>
            </>
          ) : (
            <>
              <Link to="/search" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all flex items-center gap-2.5">
                <Search size={14} strokeWidth={2.5} /> Find Trips
              </Link>
              {user && (
                <Link to="/bookings/history" className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface hover:text-primary transition-all flex items-center gap-2.5">
                  <History size={14} strokeWidth={2.5} /> My Voyages
                </Link>
              )}
            </>
          )}

          {/* User Profile / Auth Actions */}
          <div className="flex items-center gap-8 pl-12 border-l border-outline-variant/10">
            {user ? (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/5 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <UserCircle size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-40 leading-none mb-1">Authenticated</div>
                    <div className="text-xs font-black text-on-surface leading-none">{user.full_name?.split(' ')[0] || 'User'}</div>
                  </div>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="w-10 h-10 rounded-2xl bg-surface-container-high/40 flex items-center justify-center text-on-surface-variant hover:bg-error/5 hover:text-error transition-all"
                  title="Logout"
                >
                  <LogOut size={18} strokeWidth={2.5} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login">
                  <button className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-all px-4 py-2">
                    Personnel Login
                  </button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" className="!rounded-2xl !px-8 !py-3.5 !text-[10px] !font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                    Join Voyager
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden">
          <button className="p-3 bg-surface-container-high rounded-2xl text-primary">
            <Menu size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
