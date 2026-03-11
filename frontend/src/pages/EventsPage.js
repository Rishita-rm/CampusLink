import { useEffect, useState } from 'react';
import api from '../services/api';

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadEvents = async () => {
      const { data } = await api.get('/events');
      setEvents(data);
    };

    loadEvents();
  }, []);

  const saveEvent = async (eventId) => {
    try {
      await api.post(`/events/save/${eventId}`);
      setMessage('Event saved to your list');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save event');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Campus Events</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <div className="row g-3">
        {events.map((event) => (
          <div key={event.id} className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5>{event.title}</h5>
                <p className="mb-1"><strong>Date:</strong> {event.event_date?.slice(0, 10)}</p>
                <p className="mb-1"><strong>Time:</strong> {event.event_time}</p>
                <p className="mb-1"><strong>Location:</strong> {event.location}</p>
                <p className="mb-1"><strong>Category:</strong> {event.category}</p>
                <p className="mb-3">{event.description}</p>
                <button className="btn btn-outline-primary btn-sm" onClick={() => saveEvent(event.id)}>Bookmark Event</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventsPage;
