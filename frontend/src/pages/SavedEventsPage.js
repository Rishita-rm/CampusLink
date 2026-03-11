import { useEffect, useState } from 'react';
import api from '../services/api';

function SavedEventsPage() {
  const [savedEvents, setSavedEvents] = useState([]);

  const fetchSaved = async () => {
    const { data } = await api.get('/events/saved');
    setSavedEvents(data);
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const removeSaved = async (eventId) => {
    await api.delete(`/events/save/${eventId}`);
    fetchSaved();
  };

  return (
    <div>
      <h2 className="mb-3">Saved Events</h2>
      {savedEvents.length === 0 && <p className="text-muted">No saved events yet.</p>}

      <div className="row g-3">
        {savedEvents.map((event) => (
          <div key={event.id} className="col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5>{event.title}</h5>
                <p className="mb-1"><strong>Date:</strong> {event.event_date?.slice(0, 10)}</p>
                <p className="mb-1"><strong>Location:</strong> {event.location}</p>
                <p className="mb-3">{event.description}</p>
                <button className="btn btn-outline-danger btn-sm" onClick={() => removeSaved(event.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedEventsPage;
