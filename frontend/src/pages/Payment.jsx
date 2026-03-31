import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { schedule, selected, totalFare, passengers } = state || {};

  const [method, setMethod]   = useState('UPI');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const paymentMethods = [
    { id:'UPI',        icon:'📱', label:'UPI' },
    { id:'Card',       icon:'💳', label:'Credit/Debit Card' },
    { id:'NetBanking', icon:'🏦', label:'Net Banking' },
    { id:'Wallet',     icon:'👜', label:'Wallet' },
  ];

  const pay = async () => {
    if (!user) { navigate('/login'); return; }
    setLoading(true); setError('');
    try {
      // Create booking
      const { data: booking } = await api.post('/bookings', {
        user_id:       user.user_id,
        schedule_id:   schedule.schedule_id,
        total_amount:  totalFare,
        passengers,
        seat_ids:      selected.map(s => s.seat_id),
      });

      // Process payment
      const { data: payment } = await api.post('/payments', {
        booking_id:     booking.booking_id,
        amount:         totalFare,
        payment_method: method,
      });

      if (payment.payment_status === 'Failed') {
        setError('Payment failed. Please try again.');
        await api.delete(`/bookings/${booking.booking_id}`);
      } else {
        navigate(`/confirmation/${booking.booking_id}`, { state: { booking, payment } });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally { setLoading(false); }
  };

  if (!schedule) return <div className="page"><div className="alert alert-error">No booking context. <a href="/search">Start over</a></div></div>;

  return (
    <div className="page" style={{ maxWidth: 600 }}>
      <h1 className="page-title">💳 Payment</h1>
      <p className="page-subtitle">Complete your booking securely</p>

      {/* Order Summary */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom:16 }}>Order Summary</h3>
        <div style={{ display:'flex', flexDirection:'column', gap: 10, fontSize:'0.9rem' }}>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-muted)' }}>Bus</span>
            <span>{schedule.bus?.bus_name}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-muted)' }}>Route</span>
            <span>{schedule.route?.source_city} → {schedule.route?.destination_city}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-muted)' }}>Date & Time</span>
            <span>{schedule.travel_date} at {schedule.departure_time}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-muted)' }}>Seats</span>
            <span>{selected?.map(s=>s.seat_number).join(', ')}</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ color:'var(--text-muted)' }}>Passengers</span>
            <span>{passengers?.length}</span>
          </div>
          <hr className="divider" />
          <div style={{ display:'flex', justifyContent:'space-between', fontFamily:'Outfit', fontSize:'1.3rem', fontWeight:700 }}>
            <span>Total</span>
            <span style={{ color:'var(--success)' }}>₹{totalFare}</span>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom:16 }}>Payment Method</h3>
        <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
          {paymentMethods.map((m) => (
            <label key={m.id} style={{
              display:'flex', alignItems:'center', gap:14,
              padding:'14px 16px', border:'1px solid',
              borderColor: method===m.id ? 'var(--primary)' : 'var(--border)',
              borderRadius: 'var(--radius-sm)',
              background: method===m.id ? 'rgba(108,99,255,0.1)' : 'transparent',
              cursor:'pointer', transition:'all 0.2s',
            }}>
              <input type="radio" name="method" value={m.id} checked={method===m.id} onChange={()=>setMethod(m.id)} id={`method-${m.id}`} />
              <span style={{ fontSize:'1.3rem' }}>{m.icon}</span>
              <span style={{ fontWeight:500 }}>{m.label}</span>
            </label>
          ))}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <button className="btn btn-accent btn-lg btn-full" onClick={pay} disabled={loading} id="btn-pay-now">
        {loading ? '⏳ Processing Payment...' : `💳 Pay ₹${totalFare} Now`}
      </button>
      <p style={{ textAlign:'center', fontSize:'0.8rem', color:'var(--text-muted)', marginTop:12 }}>
        🔒 This is a simulated payment. No real money is charged.
      </p>
    </div>
  );
}
