import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function TicketDetails() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/bookings/${bookingId}`)
      .then(({ data }) => setBooking(data))
      .finally(() => setLoading(false));
  }, [bookingId]);

  if (loading) return <div className="loading"><div className="spinner"/> Loading ticket...</div>;
  if (!booking) return <div className="page"><div className="alert alert-error">Ticket not found</div></div>;

  const s = booking.schedule;

  return (
    <div className="page" style={{ maxWidth: 700 }}>
      <div className="no-print" style={{ display:'flex', gap:12, marginBottom:24 }}>
        <button className="btn btn-primary" onClick={() => window.print()} id="btn-print">🖨️ Print Ticket</button>
        <button className="btn btn-outline" onClick={() => window.history.back()} id="btn-back">← Back</button>
      </div>

      <div className="ticket-print" style={{ background:'linear-gradient(135deg,rgba(26,26,53,0.95),rgba(34,34,74,0.95))', border:'2px solid rgba(108,99,255,0.5)', borderRadius:20, overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.5)' }}>
        {/* Header */}
        <div style={{ background:'linear-gradient(135deg,#6C63FF,#4B44CC)', padding:'28px 36px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', opacity:0.8 }}>🚌 BTBS — Bus Ticket</div>
            <div style={{ fontSize:'1.6rem', fontFamily:'Outfit', fontWeight:800, color:'#fff' }}>E-TICKET</div>
          </div>
          <div style={{ textAlign:'right', color:'#fff' }}>
            <div style={{ fontSize:'0.8rem', opacity:0.7 }}>Booking Reference</div>
            <div style={{ fontSize:'1.2rem', fontFamily:'Outfit', fontWeight:800 }}>{booking.booking_reference}</div>
          </div>
        </div>

        {/* Route */}
        <div style={{ padding:'28px 36px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px dashed rgba(108,99,255,0.3)' }}>
          <div>
            <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:4 }}>FROM</div>
            <div style={{ fontSize:'1.8rem', fontFamily:'Outfit', fontWeight:700 }}>{s?.route?.source_city}</div>
            <div style={{ color:'var(--text-muted)' }}>{s?.departure_time}</div>
          </div>
          <div style={{ textAlign:'center', color:'var(--primary-light)' }}>
            <div style={{ fontSize:'2rem' }}>✈</div>
            <div style={{ fontSize:'0.8rem' }}>{s?.route?.distance_km} km</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:4 }}>TO</div>
            <div style={{ fontSize:'1.8rem', fontFamily:'Outfit', fontWeight:700 }}>{s?.route?.destination_city}</div>
            <div style={{ color:'var(--text-muted)' }}>{s?.arrival_time}</div>
          </div>
        </div>

        {/* Details */}
        <div style={{ padding:'24px 36px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:20, borderBottom:'1px dashed rgba(108,99,255,0.3)' }}>
          {[
            ['🗓️ Date', s?.travel_date],
            ['🚌 Bus', s?.bus?.bus_name],
            ['🏷️ Bus No.', s?.bus?.bus_number],
            ['🎯 Type', s?.bus?.bus_type],
            ['👥 Passengers', booking.num_passengers],
            ['💳 Amount', `₹${booking.total_amount}`],
          ].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:4 }}>{label}</div>
              <div style={{ fontWeight:600 }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Passengers */}
        <div style={{ padding:'24px 36px' }}>
          <div style={{ fontSize:'0.875rem', fontWeight:600, color:'var(--text-muted)', marginBottom:14, textTransform:'uppercase', letterSpacing:'0.05em' }}>
            Passengers
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {booking.passengers?.map((p, i) => (
              <div key={i} style={{ display:'flex', gap:16, padding:'10px 14px', background:'rgba(108,99,255,0.08)', borderRadius:8 }}>
                <span style={{ color:'var(--text-muted)' }}>{i+1}.</span>
                <span style={{ fontWeight:600 }}>{p.name}</span>
                <span style={{ color:'var(--text-muted)' }}>Age: {p.age}</span>
                <span style={{ color:'var(--text-muted)' }}>{p.gender}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:'16px 36px', background:'rgba(108,99,255,0.1)', textAlign:'center', fontSize:'0.8rem', color:'var(--text-muted)' }}>
          Please carry a valid ID proof during travel • BTBS Mini Project — DBMS Sem IV
        </div>
      </div>
    </div>
  );
}
