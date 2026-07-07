import { useState, useEffect } from 'react';
import api from '../services/api';

const Dashboard = () => {
  // 1. Setup State to hold the data from Spring Boot
  const [stats, setStats] = useState({
    totalFlights: 0,
    totalPassengers: 0,
    totalBookings: 0,
    totalWaitlisted: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Fetch data when the component loads
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load dashboard statistics. Is the Spring Boot backend running?');
      setLoading(false);
    }
  };

  // 3. Conditional Rendering
  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  // 4. The UI
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-primary h-100 shadow">
            <div className="card-body">
              <h5 className="card-title">Total Flights</h5>
              <h2 className="display-4">{stats.totalFlights}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-success h-100 shadow">
            <div className="card-body">
              <h5 className="card-title">Total Passengers</h5>
              <h2 className="display-4">{stats.totalPassengers}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-info h-100 shadow">
            <div className="card-body">
              <h5 className="card-title">Total Bookings</h5>
              <h2 className="display-4">{stats.totalBookings}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-warning h-100 shadow">
            <div className="card-body">
              <h5 className="card-title">Waitlisted</h5>
              <h2 className="display-4">{stats.totalWaitlisted}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;