import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">AirGuard Overbooking</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/flights">Flights</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/passengers">Passengers</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/bookings">Bookings</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/waitlist">Waitlist</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;