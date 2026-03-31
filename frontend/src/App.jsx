import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import SearchBuses from './pages/SearchBuses';
import BusList from './pages/BusList';
import SeatSelection from './pages/SeatSelection';
import PassengerDetails from './pages/PassengerDetails';
import Payment from './pages/Payment';
import BookingConfirmation from './pages/BookingConfirmation';
import BookingHistory from './pages/BookingHistory';
import TicketDetails from './pages/TicketDetails';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBuses from './pages/admin/ManageBuses';
import ManageRoutes from './pages/admin/ManageRoutes';
import ManageSchedules from './pages/admin/ManageSchedules';
import AdminReports from './pages/admin/AdminReports';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/"               element={<Home />} />
        <Route path="/register"       element={<Register />} />
        <Route path="/login"          element={<Login />} />
        <Route path="/admin/login"    element={<AdminLogin />} />
        <Route path="/search"         element={<SearchBuses />} />
        <Route path="/buses"          element={<BusList />} />
        <Route path="/seats/:scheduleId" element={<SeatSelection />} />
        <Route path="/passengers"     element={<PassengerDetails />} />
        <Route path="/payment"        element={<Payment />} />
        <Route path="/confirmation/:bookingId" element={<BookingConfirmation />} />
        <Route path="/bookings/history"        element={<BookingHistory />} />
        <Route path="/ticket/:bookingId"       element={<TicketDetails />} />
        <Route path="/admin/dashboard"  element={<AdminDashboard />} />
        <Route path="/admin/buses"      element={<ManageBuses />} />
        <Route path="/admin/routes"     element={<ManageRoutes />} />
        <Route path="/admin/schedules"  element={<ManageSchedules />} />
        <Route path="/admin/reports"    element={<AdminReports />} />
      </Routes>
    </AuthProvider>
  );
}
