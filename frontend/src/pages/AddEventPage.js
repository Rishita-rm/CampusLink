import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AddEventPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    eventDate: '',
    eventTime: '',
    location: '',
    category: '',
    description: '',
  });

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.post('/admin/events', form);
    navigate('/admin/dashboard');
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2>Add Campus Event</h2>
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-6"><input className="form-control" name="title" placeholder="Title" onChange={onChange} required /></div>
            <div className="col-md-3"><input className="form-control" type="date" name="eventDate" onChange={onChange} required /></div>
            <div className="col-md-3"><input className="form-control" type="time" name="eventTime" onChange={onChange} required /></div>
            <div className="col-md-6"><input className="form-control" name="location" placeholder="Location" onChange={onChange} required /></div>
            <div className="col-md-6"><input className="form-control" name="category" placeholder="Category" onChange={onChange} required /></div>
            <div className="col-12"><textarea className="form-control" name="description" rows="4" placeholder="Description" onChange={onChange} required /></div>
          </div>
          <button className="btn btn-primary mt-3" type="submit">Create Event</button>
        </form>
      </div>
    </div>
  );
}

export default AddEventPage;
