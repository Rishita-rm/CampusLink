import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    eventDate: '',
    eventTime: '',
    location: '',
    category: '',
    description: '',
  });

  useEffect(() => {
    const loadEvent = async () => {
      const { data } = await api.get('/events');
      const selected = data.find((evt) => String(evt.id) === String(id));
      if (!selected) return;

      setForm({
        title: selected.title,
        eventDate: selected.event_date?.slice(0, 10),
        eventTime: selected.event_time,
        location: selected.location,
        category: selected.category,
        description: selected.description,
      });
    };

    loadEvent();
  }, [id]);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/admin/events/${id}`, form);
    navigate('/admin/dashboard');
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2>Edit Event</h2>
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-6"><input className="form-control" name="title" value={form.title} onChange={onChange} required /></div>
            <div className="col-md-3"><input className="form-control" type="date" name="eventDate" value={form.eventDate} onChange={onChange} required /></div>
            <div className="col-md-3"><input className="form-control" type="time" name="eventTime" value={form.eventTime} onChange={onChange} required /></div>
            <div className="col-md-6"><input className="form-control" name="location" value={form.location} onChange={onChange} required /></div>
            <div className="col-md-6"><input className="form-control" name="category" value={form.category} onChange={onChange} required /></div>
            <div className="col-12"><textarea className="form-control" name="description" rows="4" value={form.description} onChange={onChange} required /></div>
          </div>
          <button className="btn btn-primary mt-3" type="submit">Update Event</button>
        </form>
      </div>
    </div>
  );
}

export default EditEventPage;
