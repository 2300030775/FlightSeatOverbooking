import { useState, useEffect } from 'react';
import api from '../services/api';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [flights, setFlights] = useState([]);
  const [passengers, setPassengers] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newBooking, setNewBooking] = useState({
    flightId: '',
    passengerId: ''
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      // Fetch all three endpoints simultaneously for performance
      const [bookingsRes, flightsRes, passengersRes] = await Promise.all([
        api.get('/bookings'),
        api.get('/flights'),
        api.get('/passengers')
      ]);
      
      setBookings(bookingsRes.data);
      setFlights(flightsRes.data);
      setPassengers(passengersRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load booking data.');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewBooking({ ...newBooking, [e.target.name]: e.target.value });
  };

  const handleBookSeat = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/bookings', newBooking);
      
      // If our Spring Boot logic waitlisted them, alert the user!
      if (response.data.bookingStatus === 'WAITLISTED') {
        alert('Flight is full! Passenger has been automatically added to the Waitlist.');
      } else {
        alert('Seat successfully booked and confirmed!');
      }

      setNewBooking({ flightId: '', passengerId: '' });
      fetchInitialData(); // Refresh all tables to get updated seat counts
    } catch (err) {
      alert('Error processing booking.');
    }
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking? This action will trigger automatic waitlist promotion if the flight is full.')) {
      try {
        const response = await api.post(`/bookings/${id}/cancel`);
        // Show the exact algorithm result from Spring Boot
        alert(response.data); 
        fetchInitialData();
      } catch (err) {
        alert('Error cancelling booking.');
      }
    }
  };

  // Helper function to color-code statuses
  const getStatusBadge = (status) => {
    switch(status) {
      case 'CONFIRMED': return 'bg-success';
      case 'WAITLISTED': return 'bg-warning text-dark';
      case 'CANCELLED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-info"></div></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="row">
      {/* Left Column: Booking Form */}
      <div className="col-md-4 mb-4">
        <div className="card shadow">
          <div className="card-header bg-info text-white">
            <h5 className="mb-0">Book a Seat</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleBookSeat}>
              <div className="mb-3">
                <label className="form-label">Select Flight</label>
                <select className="form-select" name="flightId" value={newBooking.flightId} onChange={handleInputChange} required>
                  <option value="">-- Choose Flight --</option>
                  {flights.map(flight => (
                    <option key={flight.id} value={flight.id}>
                      {flight.flightNumber} ({flight.source} to {flight.destination}) - {flight.availableSeats} seats left
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Select Passenger</label>
                <select className="form-select" name="passengerId" value={newBooking.passengerId} onChange={handleInputChange} required>
                  <option value="">-- Choose Passenger --</option>
                  {passengers.map(passenger => (
                    <option key={passenger.id} value={passenger.id}>
                      {passenger.name} (Passport: {passenger.passportNumber})
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-info text-white w-100 fw-bold">Process Booking</button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Column: Bookings Table */}
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Booking Records</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover table-striped mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Flight</th>
                    <th>Passenger</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr><td colSpan="6" className="text-center py-3">No bookings found.</td></tr>
                  ) : (
                    bookings.map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td className="fw-bold">{booking.flightNumber}</td>
                        <td>{booking.passengerName}</td>
                        <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${getStatusBadge(booking.bookingStatus)}`}>
                            {booking.bookingStatus}
                          </span>
                        </td>
                        <td>
                          {booking.bookingStatus !== 'CANCELLED' && (
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancelBooking(booking.id)}>
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;