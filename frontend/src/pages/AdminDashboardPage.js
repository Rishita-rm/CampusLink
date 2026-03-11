import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function AdminDashboardPage() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    const { data } = await api.get('/events');
    setEvents(data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const deleteEvent = async (id) => {
    await api.delete(`/admin/events/${id}`);
    loadEvents();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Admin Dashboard</h2>
        <Link className="btn btn-primary" to="/admin/events/add">Add Event</Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Location</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.event_date?.slice(0, 10)}</td>
                <td>{event.location}</td>
                <td>{event.category}</td>
                <td>
                  <Link className="btn btn-sm btn-outline-primary me-2" to={`/admin/events/edit/${event.id}`}>Edit</Link>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deleteEvent(event.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
