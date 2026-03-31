import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { user } = useAuth();

  const features = [
    { icon: '🔍', title: 'Search Buses',    desc: 'Find buses between any cities instantly' },
    { icon: '💺', title: 'Select Seats',    desc: 'Choose your preferred seat visually' },
    { icon: '💳', title: 'Easy Payment',    desc: 'Pay via UPI, Card, NetBanking or Wallet' },
    { icon: '🎫', title: 'Digital Ticket',  desc: 'Download or print your e-ticket anytime' },
    { icon: '❌', title: 'Easy Cancellation', desc: 'Cancel and get auto-calculated refund' },
    { icon: '📊', title: 'Admin Reports',   desc: 'Real-time booking and revenue insights' },
  ];

  const routes = [
    { from: 'Chennai',    to: 'Coimbatore',  fare: '₹600', time: '8h', buses: 12 },
    { from: 'Chennai',    to: 'Madurai',     fare: '₹560', time: '7.5h', buses: 8 },
    { from: 'Coimbatore', to: 'Bangalore',   fare: '₹550', time: '6h', buses: 10 },
    { from: 'Chennai',    to: 'Salem',       fare: '₹450', time: '5.5h', buses: 6 },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Book Bus Tickets<br />
            <span className="gradient-text">Instantly Online</span>
          </h1>
          <p className="hero-subtitle">
            Search from hundreds of routes, pick your seat, and travel with ease.
            Tamil Nadu's most advanced bus booking platform.
          </p>
          <div className="hero-cta">
            <Link to="/search" className="btn btn-primary btn-lg" id="btn-search-now">
              🔍 Search Buses
            </Link>
            {!user && (
              <Link to="/register" className="btn btn-outline btn-lg" id="btn-get-started">
                Get Started Free
              </Link>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <div className="bus-card">
            <div className="bus-route">Chennai → Coimbatore</div>
            <div className="bus-details">
              <span>🚌 AC Sleeper</span>
              <span>💺 40 seats</span>
              <span>⏱ 8h journey</span>
            </div>
            <div className="bus-fare">Starting from <strong>₹600</strong></div>
            <div className="bus-seats">
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} className={`mini-seat ${[2,7,11,15].includes(i) ? 'booked' : 'free'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container stats-row">
        <div className="stat-pill"><strong>10,000+</strong> <span>Happy Travellers</span></div>
        <div className="stat-pill"><strong>50+</strong>     <span>Routes Available</span></div>
        <div className="stat-pill"><strong>200+</strong>    <span>Buses Daily</span></div>
        <div className="stat-pill"><strong>24/7</strong>    <span>Customer Support</span></div>
      </section>

      {/* Features */}
      <section className="container features-sec">
        <h2 className="sec-title">Why Choose BTBS?</h2>
        <div className="grid-3" style={{ marginTop: '28px' }}>
          {features.map((f) => (
            <div className="card feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="container routes-sec">
        <h2 className="sec-title">Popular Routes</h2>
        <div className="grid-2" style={{ marginTop: '28px' }}>
          {routes.map((r) => (
            <Link to={`/search?source=${r.from}&destination=${r.to}`} className="route-card" key={r.from + r.to} id={`route-${r.from}-${r.to}`}>
              <div className="route-cities">
                <span className="city">{r.from}</span>
                <span className="route-arrow">⟶</span>
                <span className="city">{r.to}</span>
              </div>
              <div className="route-meta">
                <span>🕐 {r.time}</span>
                <span>🚌 {r.buses} buses/day</span>
                <span className="route-fare">{r.fare}+</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Bus Ticket Booking System (BTBS) — DBMS Mini Project | B.E. CSE, Semester IV</p>
        <p style={{ marginTop: '8px', fontSize: '0.8rem', opacity: 0.5 }}>Powered by PostgreSQL · NestJS · React</p>
      </footer>
    </div>
  );
}
