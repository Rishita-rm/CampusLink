import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState({ savedEvents: [], incomingRequests: [], outgoingRequests: [] });

  useEffect(() => {
    const fetchSummary = async () => {
      const { data } = await api.get('/users/dashboard');
      setSummary(data);
    };

    fetchSummary();
  }, []);

  return (
    <div>
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h2 className="mb-2">Welcome, {user?.full_name}</h2>
          <p className="text-muted mb-0">Quickly manage your profile, study buddy requests, and saved events.</p>
          <div className="mt-3 d-flex gap-2 flex-wrap">
            <Link to="/study-buddies" className="btn btn-outline-primary">Find Study Buddies</Link>
            <Link to="/events" className="btn btn-outline-primary">Browse Events</Link>
            <Link to="/saved-events" className="btn btn-outline-primary">Saved Events</Link>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm"><div className="card-body"><h5>Saved Events</h5><p className="display-6 mb-0">{summary.savedEvents.length}</p></div></div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm"><div className="card-body"><h5>Incoming Requests</h5><p className="display-6 mb-0">{summary.incomingRequests.length}</p></div></div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm"><div className="card-body"><h5>Outgoing Requests</h5><p className="display-6 mb-0">{summary.outgoingRequests.length}</p></div></div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
