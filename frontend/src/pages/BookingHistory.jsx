import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function BookingHistory() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get(`/bookings/user/${user.user_id}`)
      .then(({ data }) => setBookings(data))
      .finally(() => setLoading(false));
  }, [user]);

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    setCancelling(id);
    try {
      await api.post('/cancellations', { booking_id: id, reason: 'User request' });
      setBookings((prev) =>
        prev.map((b) => b.booking_id === id ? { ...b, booking_status: 'Cancelled' } : b)
      );
    } catch (err) {
      alert('Cancellation failed');
    } finally { setCancelling(null); }
  };

  if (loading) return <div className="loading"><div className="spinner"/> Loading your bookings...</div>;

  return (
    <div className="page">
      <h1 className="page-title">📋 My Bookings</h1>
      <p className="page-subtitle">All your bus ticket bookings</p>

      {bookings.length === 0 ? (
        <div className="card" style={{ textAlign:'center', padding:60 }}>
          <div style={{ fontSize:'4rem', marginBottom:16 }}>🎫</div>
          <h3>No bookings yet</h3>
          <p style={{ color:'var(--text-muted)', marginTop:8, marginBottom:24 }}>Start by searching for a bus!</p>
          <Link to="/search" className="btn btn-primary" id="btn-book-first">Search Buses →</Link>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {bookings.map((b) => (
            <div className="card" key={b.booking_id} id={`booking-${b.booking_id}`}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:16 }}>
                <div>
                  <div style={{ display:'flex', gap:10, alignItems:'center', marginBottom:8 }}>
                    <h3 style={{ fontFamily:'Outfit' }}>{b.booking_reference}</h3>
                    <span className={`badge ${b.booking_status==='Confirmed' ? 'badge-green' : b.booking_status==='Cancelled' ? 'badge-red' : 'badge-yellow'}`}>
                      {b.booking_status}
                    </span>
                  </div>
                  <div style={{ display:'flex', gap:20, color:'var(--text-muted)', fontSize:'0.875rem', flexWrap:'wrap' }}>
                    <span>🚌 {b.schedule?.bus?.bus_name}</span>
                    <span>📍 {b.schedule?.route?.source_city} → {b.schedule?.route?.destination_city}</span>
                    <span>📅 {b.schedule?.travel_date}</span>
                    <span>🕐 {b.schedule?.departure_time}</span>
                    <span>👥 {b.num_passengers} passenger{b.num_passengers>1?'s':''}</span>
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily:'Outfit', fontSize:'1.4rem', fontWeight:700, color:'var(--success)', marginBottom:10 }}>
                    ₹{b.total_amount}
                  </div>
                  <div style={{ display:'flex', gap:8 }}>
                    <Link to={`/ticket/${b.booking_id}`} className="btn btn-outline btn-sm" id={`btn-ticket-${b.booking_id}`}>
                      🎫 Ticket
                    </Link>
                    {b.booking_status === 'Confirmed' && (
                      <button
                        className="btn btn-danger btn-sm"
                        id={`btn-cancel-${b.booking_id}`}
                        disabled={cancelling === b.booking_id}
                        onClick={() => cancel(b.booking_id)}
                      >
                        {cancelling === b.booking_id ? '...' : '❌ Cancel'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
