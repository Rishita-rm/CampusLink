import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';

function StudyBuddiesPage() {
  const [filters, setFilters] = useState({ course: '', interest: '' });
  const [students, setStudents] = useState([]);
  const [requests, setRequests] = useState({ incoming: [], outgoing: [] });
  const [message, setMessage] = useState('');

  const fetchStudents = useCallback(async () => {
    const { data } = await api.get('/users/search', { params: filters });
    setStudents(data);
  }, [filters]);

  const fetchRequests = useCallback(async () => {
    const { data } = await api.get('/buddies/requests');
    setRequests(data);
  }, []);

  useEffect(() => {
    fetchStudents();
    fetchRequests();
  }, [fetchStudents, fetchRequests]);

  const sendRequest = async (receiverId) => {
    try {
      await api.post('/buddies/request', { receiverId });
      setMessage('Request sent successfully');
      fetchRequests();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not send request');
    }
  };

  const updateRequest = async (requestId, status) => {
    await api.put(`/buddies/requests/${requestId}`, { status });
    fetchRequests();
  };

  const onSearch = (e) => {
    e.preventDefault();
    fetchStudents();
  };

  return (
    <div>
      <h2 className="mb-3">Study Buddy Finder</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <form className="row g-2 mb-4" onSubmit={onSearch}>
        <div className="col-md-5"><input className="form-control" placeholder="Search by course" value={filters.course} onChange={(e) => setFilters((p) => ({ ...p, course: e.target.value }))} /></div>
        <div className="col-md-5"><input className="form-control" placeholder="Search by interest" value={filters.interest} onChange={(e) => setFilters((p) => ({ ...p, interest: e.target.value }))} /></div>
        <div className="col-md-2"><button className="btn btn-primary w-100" type="submit">Search</button></div>
      </form>

      <div className="row g-3 mb-4">
        {students.map((student) => (
          <div key={student.id} className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5>{student.full_name}</h5>
                <p className="mb-1"><strong>Course:</strong> {student.course}</p>
                <p className="mb-1"><strong>Interests:</strong> {student.interests}</p>
                <p className="mb-3"><strong>Bio:</strong> {student.bio || 'No bio yet.'}</p>
                <button className="btn btn-outline-primary btn-sm" onClick={() => sendRequest(student.id)}>Send Request</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5>Incoming Requests</h5>
              {requests.incoming.length === 0 ? <p className="text-muted">No incoming requests.</p> : requests.incoming.map((r) => (
                <div key={r.id} className="mb-2 d-flex justify-content-between align-items-center">
                  <span>{r.sender_name} ({r.course})</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm" onClick={() => updateRequest(r.id, 'accepted')}>Accept</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => updateRequest(r.id, 'rejected')}>Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5>Outgoing Requests</h5>
              {requests.outgoing.length === 0 ? <p className="text-muted">No outgoing requests.</p> : requests.outgoing.map((r) => (
                <p key={r.id} className="mb-2">{r.receiver_name} - <span className="badge text-bg-secondary">{r.status}</span></p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudyBuddiesPage;
