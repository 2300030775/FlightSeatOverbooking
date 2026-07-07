import { useState, useEffect } from 'react';
import api from '../services/api';

const Waitlist = () => {
  const [waitlists, setWaitlists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWaitlist();
  }, []);

  const fetchWaitlist = async () => {
    try {
      const response = await api.get('/waitlist');
      setWaitlists(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch waitlist data. Check backend connection.');
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-warning"></div></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="card shadow border-warning">
      <div className="card-header bg-warning text-dark fw-bold">
        <h5 className="mb-0">Priority Waitlist Queue</h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>Queue ID</th>
                <th>Flight Route</th>
                <th>Passenger Name</th>
                <th>Contact Email</th>
                <th>Timestamp (Priority)</th>
              </tr>
            </thead>
            <tbody>
              {waitlists.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-4">No passengers are currently on the waitlist.</td></tr>
              ) : (
                waitlists.map(item => (
                  <tr key={item.id}>
                    <td>
                      <span className="badge bg-secondary">#{item.id}</span>
                    </td>
                    <td className="fw-bold">
                      {item.flight?.flightNumber} ({item.flight?.source} &rarr; {item.flight?.destination})
                    </td>
                    <td>{item.passenger?.name}</td>
                    <td>{item.passenger?.email}</td>
                    <td>{new Date(item.requestDate).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Waitlist;