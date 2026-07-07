import { useState, useEffect } from 'react';
import api from '../services/api';

const Passengers = () => {
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State to hold the new passenger form data
  const [newPassenger, setNewPassenger] = useState({
    name: '',
    passportNumber: '',
    phone: '',
    email: '',
    age: ''
  });

  useEffect(() => {
    fetchPassengers();
  }, []);

  const fetchPassengers = async () => {
    try {
      const response = await api.get('/passengers');
      setPassengers(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch passengers.');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewPassenger({ ...newPassenger, [e.target.name]: e.target.value });
  };

  const handleAddPassenger = async (e) => {
    e.preventDefault();
    try {
      await api.post('/passengers', newPassenger);
      // Clear the form after successful save
      setNewPassenger({
        name: '',
        passportNumber: '',
        phone: '',
        email: '',
        age: ''
      });
      // Fetch the updated list
      fetchPassengers();
    } catch (err) {
      alert('Error adding passenger. Please ensure the email and passport number are unique.');
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-success"></div></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="row">
      {/* Left Column: Add Passenger Form */}
      <div className="col-md-4 mb-4">
        <div className="card shadow">
          <div className="card-header bg-success text-white">
            <h5 className="mb-0">Register Passenger</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleAddPassenger}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" name="name" value={newPassenger.name} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Passport Number</label>
                <input type="text" className="form-control" name="passportNumber" value={newPassenger.passportNumber} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                {/* Type "tel" helps bring up the number pad on mobile devices */}
                <input type="tel" className="form-control" name="phone" value={newPassenger.phone} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" name="email" value={newPassenger.email} onChange={handleInputChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input type="number" className="form-control" name="age" value={newPassenger.age} onChange={handleInputChange} required min="0" />
              </div>
              <button type="submit" className="btn btn-success w-100">Register</button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Column: Passenger List Table */}
      <div className="col-md-8">
        <div className="card shadow">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Registered Passengers</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover table-striped mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Passport</th>
                    <th>Contact Info</th>
                    <th>Age</th>
                  </tr>
                </thead>
                <tbody>
                  {passengers.length === 0 ? (
                    <tr><td colSpan="5" className="text-center py-3">No passengers registered yet.</td></tr>
                  ) : (
                    passengers.map(passenger => (
                      <tr key={passenger.id}>
                        <td>{passenger.id}</td>
                        <td className="fw-bold">{passenger.name}</td>
                        <td>{passenger.passportNumber}</td>
                        <td>
                          <div>{passenger.email}</div>
                          <small className="text-muted">{passenger.phone}</small>
                        </td>
                        <td>{passenger.age}</td>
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

export default Passengers;