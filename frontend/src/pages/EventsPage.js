import { useEffect, useState } from 'react';
import api from '../services/api';

const catClass = (cat) => `cat-${['Academic','Tech','Wellbeing','Career'].includes(cat) ? cat : 'default'}`;

const catIcon = (cat) => ({
  Academic: 'bi-book-fill',
  Tech: 'bi-cpu-fill',
  Wellbeing: 'bi-heart-fill',
  Career: 'bi-briefcase-fill',
}[cat] || 'bi-calendar-fill');

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-GB', { weekday:'short', day:'numeric', month:'short', year:'numeric' });
};

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [toast, setToast] = useState({ msg: '', type: '' });
  const [saving, setSaving] = useState(null);

  useEffect(() => { api.get('/events').then(({ data }) => setEvents(data)); }, []);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg:'', type:'' }), 3000);
  };

  const saveEvent = async (eventId) => {
    setSaving(eventId);
    try {
      await api.post(`/events/save/${eventId}`);
      showToast('Event bookmarked!', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not save event', 'danger');
    } finally {
      setSaving(null);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2><i className="bi bi-calendar-event me-2" style={{color:'var(--primary)'}}></i>Campus Events</h2>
        <p>{events.length} upcoming event{events.length !== 1 ? 's' : ''} available</p>
      </div>

      {toast.msg && (
        <div className={`alert alert-${toast.type} d-flex align-items-center gap-2`}>
          <i className={`bi bi-${toast.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
          {toast.msg}
        </div>
      )}

      {events.length === 0 ? (
        <div className="empty-state"><i className="bi bi-calendar-x"></i><p>No events available right now.</p></div>
      ) : (
        <div className="row g-3">
          {events.map((event) => (
            <div key={event.id} className="col-md-6">
              <div className="event-card">
                <div className="event-card-header">
                  <div style={{display:'flex',alignItems:'center',gap:'0.6rem'}}>
                    <div style={{width:36,height:36,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem'}}
                      className={catClass(event.category)}>
                      <i className={`bi ${catIcon(event.category)}`}></i>
                    </div>
                    <h6 style={{margin:0,fontWeight:700,fontSize:'0.95rem'}}>{event.title}</h6>
                  </div>
                  <span className={`badge ${catClass(event.category)}`}>{event.category}</span>
                </div>
                <div className="event-card-body">
                  <div className="event-meta">
                    <div className="event-meta-item"><i className="bi bi-calendar3"></i>{formatDate(event.event_date)}</div>
                    <div className="event-meta-item"><i className="bi bi-clock"></i>{event.event_time?.slice(0,5)}</div>
                    <div className="event-meta-item"><i className="bi bi-geo-alt-fill"></i>{event.location}</div>
                  </div>
                  <p style={{fontSize:'0.875rem',color:'var(--text-muted)',margin:'0 0 1rem',lineHeight:'1.6'}}>{event.description}</p>
                  <button className="btn btn-outline-primary btn-sm" onClick={() => saveEvent(event.id)} disabled={saving === event.id}>
                    {saving === event.id
                      ? <><span className="spinner-border spinner-border-sm me-1"></span>Saving...</>
                      : <><i className="bi bi-bookmark-plus me-1"></i>Bookmark</>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EventsPage;
