import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function SeatSelection() {
  const { scheduleId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const schedule = state?.schedule;
  const fare = state?.fare || 0;

  const [allSeats, setAllSeats]     = useState([]);
  const [bookedIds, setBookedIds]   = useState([]);
  const [selected, setSelected]     = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    if (!schedule) return;
    Promise.all([
      api.get(`/seats/bus/${schedule.bus_id}`),
      // Booked seats for this schedule — derived from bookings endpoint
    ]).then(([seatsRes]) => {
      setAllSeats(seatsRes.data);
      // In production, fetch booked seats for this schedule
      setBookedIds([1, 3, 5]); // demo
    }).finally(() => setLoading(false));
  }, [schedule]);

  const toggleSeat = (seat) => {
    if (bookedIds.includes(seat.seat_id)) return;
    setSelected((prev) =>
      prev.find((s) => s.seat_id === seat.seat_id)
        ? prev.filter((s) => s.seat_id !== seat.seat_id)
        : [...prev, seat]
    );
  };

  const proceed = () => {
    navigate('/passengers', {
      state: { schedule, selected, totalFare: fare * selected.length },
    });
  };

  if (!schedule) return <div className="page"><div className="alert alert-error">No schedule selected. <a href="/search">Go back</a></div></div>;
  if (loading) return <div className="loading"><div className="spinner"/> Loading seats...</div>;

  const lowerSeats = allSeats.filter((s) => s.deck === 'Lower');
  const upperSeats = allSeats.filter((s) => s.deck === 'Upper');

  const SeatBtn = ({ seat }) => {
    const isBooked   = bookedIds.includes(seat.seat_id);
    const isSelected = selected.find((s) => s.seat_id === seat.seat_id);
    return (
      <div
        className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
        onClick={() => toggleSeat(seat)}
        title={`${seat.seat_number} (${seat.seat_type})`}
        id={`seat-${seat.seat_id}`}
      >
        {seat.seat_number}
      </div>
    );
  };

  return (
    <div className="page" style={{ maxWidth: 800 }}>
      <h1 className="page-title">💺 Select Seats</h1>
      <p className="page-subtitle">{schedule.bus?.bus_name} · {schedule.travel_date} · {schedule.departure_time}</p>

      {/* Legend */}
      <div style={{ display:'flex', gap:20, marginBottom:24, flexWrap:'wrap', alignItems:'center' }}>
        {[['available','Available'],['selected','Selected'],['booked','Booked']].map(([cls,lbl]) => (
          <div key={cls} style={{ display:'flex', gap:8, alignItems:'center' }}>
            <div className={`seat ${cls}`} style={{ width:32, height:32, fontSize:'0.6rem', cursor:'default' }}>A1</div>
            <span style={{ fontSize:'0.875rem', color:'var(--text-muted)' }}>{lbl}</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        {lowerSeats.length > 0 && (
          <>
            <h3 style={{ marginBottom:16, color:'var(--text-muted)', fontSize:'0.875rem', textTransform:'uppercase' }}>Lower Deck</h3>
            <div className="seat-map" style={{ gridTemplateColumns:'repeat(4, 44px)' }}>
              {lowerSeats.map((s) => <SeatBtn key={s.seat_id} seat={s} />)}
            </div>
          </>
        )}
        {upperSeats.length > 0 && (
          <>
            <hr className="divider" />
            <h3 style={{ marginBottom:16, color:'var(--text-muted)', fontSize:'0.875rem', textTransform:'uppercase' }}>Upper Deck</h3>
            <div className="seat-map" style={{ gridTemplateColumns:'repeat(4, 44px)' }}>
              {upperSeats.map((s) => <SeatBtn key={s.seat_id} seat={s} />)}
            </div>
          </>
        )}
      </div>

      {/* Summary */}
      <div className="card">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ color:'var(--text-muted)', fontSize:'0.875rem' }}>Selected: <strong style={{ color:'var(--text)' }}>{selected.map(s=>s.seat_number).join(', ') || 'None'}</strong></div>
            <div style={{ marginTop:8, fontFamily:'Outfit', fontSize:'1.4rem', color:'var(--success)' }}>
              Total: ₹{(fare * selected.length).toFixed(0)}
            </div>
          </div>
          <button className="btn btn-primary btn-lg" disabled={selected.length === 0} onClick={proceed} id="btn-proceed-passengers">
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
