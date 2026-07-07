import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Flights from './pages/Flights';
import Passengers from './pages/Passengers'; // Add to the top imports
import Bookings from './pages/Bookings';
import Waitlist from './pages/Waitlist';




function App() {
  return (
    <Router>
      {/* Navbar will sit at the top of every page */}
      <Navbar />
      
      {/* Bootstrap container to center our page content */}
      <div className="container mt-4">
        <Routes>
          {/* Automatically redirect the base URL to the Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/passengers" element={<Passengers />} /> // Add to the Routes
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/waitlist" element={<Waitlist />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;