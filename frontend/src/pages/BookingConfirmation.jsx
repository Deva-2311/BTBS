import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function BookingConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { booking, payment } = state || {};

  if (!booking) return <div className="page"><div className="alert alert-error">Booking not found. <a href="/">Go Home</a></div></div>;

  return (
    <div className="page" style={{ maxWidth: 600, textAlign:'center', paddingTop: 60 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize:'5rem', marginBottom:16, animation:'pop 0.5s ease-out' }}>🎉</div>
        <h1 className="page-title">Booking Confirmed!</h1>
        <p className="page-subtitle">Your ticket has been booked successfully</p>
      </div>

      <div className="card" style={{ textAlign:'left', marginBottom:24 }}>
        <div style={{ display:'grid', gap:16 }}>
          <InfoRow label="Booking Reference" value={booking.booking_reference} highlight />
          <InfoRow label="Route" value={`${booking.schedule?.route?.source_city} → ${booking.schedule?.route?.destination_city}`} />
          <InfoRow label="Bus" value={`${booking.schedule?.bus?.bus_name} (${booking.schedule?.bus?.bus_number})`} />
          <InfoRow label="Date" value={booking.schedule?.travel_date} />
          <InfoRow label="Departure" value={booking.schedule?.departure_time} />
          <InfoRow label="Passengers" value={booking.num_passengers} />
          <InfoRow label="Total Amount" value={`₹${booking.total_amount}`} />
          <InfoRow label="Payment" value={payment?.payment_method} />
          <InfoRow label="Transaction ID" value={payment?.transaction_id} />
          <InfoRow label="Status" value={<span className="badge badge-green">✅ Confirmed</span>} />
        </div>
      </div>

      <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
        <Link to={`/ticket/${booking.booking_id}`} className="btn btn-primary btn-lg" id="btn-view-ticket">
          🎫 View Ticket
        </Link>
        <Link to="/bookings/history" className="btn btn-outline" id="btn-my-bookings">
          📋 My Bookings
        </Link>
        <Link to="/search" className="btn btn-outline" id="btn-book-another">
          🔍 Book Another
        </Link>
      </div>

      <style>{`@keyframes pop { from{transform:scale(0.5);opacity:0} to{transform:scale(1);opacity:1} }`}</style>
    </div>
  );
}

function InfoRow({ label, value, highlight }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
      <span style={{ color:'var(--text-muted)', fontSize:'0.875rem' }}>{label}</span>
      <span style={{ fontWeight:600, color: highlight ? 'var(--accent)' : 'var(--text)' }}>{value}</span>
    </div>
  );
}
