import { useState, useEffect } from 'react';
import api from '../services/api';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State to hold the new flight form data
  const [newFlight, setNewFlight] = useState({
    flightNumber: '',
    source: '',
    destination: '',
    departureTime: '',
    arrivalTime: '',
    totalSeats: '',
    flightStatus: 'SCHEDULED'
  });

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const response = await api.get('/flights');
      setFlights(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch flights.');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewFlight({ ...newFlight, [e.target.name]: e.target.value });
  };

  const handleAddFlight = async (e) => {
    e.preventDefault();
    try {
      await api.post('/flights', newFlight);
      // Clear the form after successful save
      setNewFlight({
        flightNumber: '',
        source: '',
        destination: '',
        departureTime: '',
        arrivalTime: '',
        totalSeats: '',
        flightStatus: 'SCHEDULED'
      });
      // Fetch the updated list
      fetchFlights();
    } catch (err) {
      alert('Error adding flight. Please check if all fields are filled correctly.');
    }
  };

  const handleDeleteFlight = async (id) => {
    if (window.confirm('Are you sure you want to delete this flight?')) {
      try {
        await api.delete(`/flights/${id}`);
        fetchFlights(); // Refresh list after deletion
      } catch (err) {
        alert('Error deleting flight.');
      }
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="row">
      {/* Left Column: Add Flight Form */}
      <div className="col-md-4 mb-4">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">Add New Flight</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleAddFlight}>
              <div className="mb-3">
                <label className="form-label">Flight Number</label>
                <input type="text" className="form-control" name="flightNumber" value={newFlight.flightNumber} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Source</label>
                <input type="text" className="form-control" name="source" value={newFlight.source} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Destination</label>
                <input type="text" className="form-control" name="destination" value={newFlight.destination} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Departure Time</label>
                {/* datetime-local perfectly maps to Java's LocalDateTime */}
                <input type="datetime-local" className="form-control" name="departureTime" value={newFlight.departureTime} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Arrival Time</label>
                <input type="datetime-local" className="form-control" name="arrivalTime" value={newFlight.arrivalTime} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Total Seats</label>
                <input type="number" className="form-control" name="totalSeats" value={newFlight.totalSeats} onChange={handleInputChange} required min="1" />
              </div>
              <button type="submit" className="btn btn-primary w-100">Save Flight</button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Column: Flight List Table */}
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Available Flights</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover table-striped mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Flight No.</th>
                    <th>Route</th>
                    <th>Departure</th>
                    <th>Seats (Avail/Total)</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {flights.length === 0 ? (
                    <tr><td colSpan="6" className="text-center py-3">No flights scheduled yet.</td></tr>
                  ) : (
                    flights.map(flight => (
                      <tr key={flight.id}>
                        <td className="fw-bold">{flight.flightNumber}</td>
                        <td>{flight.source} &rarr; {flight.destination}</td>
                        <td>{new Date(flight.departureTime).toLocaleString()}</td>
                        <td>
                          <span className={`badge ${flight.availableSeats === 0 ? 'bg-danger' : 'bg-success'}`}>
                            {flight.availableSeats} / {flight.totalSeats}
                          </span>
                        </td>
                        <td>{flight.flightStatus}</td>
                        <td>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDeleteFlight(flight.id)}>
                            Delete
                          </button>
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

export default Flights;