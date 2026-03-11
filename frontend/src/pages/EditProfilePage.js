import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function EditProfilePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', course: '', interests: '', bio: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      const { data } = await api.get('/users/profile');
      setForm({
        fullName: data.full_name || '',
        course: data.course || '',
        interests: data.interests || '',
        bio: data.bio || '',
      });
    };

    loadProfile();
  }, []);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.put('/users/profile', form);
    setMessage('Profile updated successfully');
    setTimeout(() => navigate('/profile'), 900);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <h2>Edit Profile</h2>
            {message && <div className="alert alert-success">{message}</div>}
            <form onSubmit={onSubmit}>
              <div className="mb-3"><input className="form-control" name="fullName" value={form.fullName} onChange={onChange} required /></div>
              <div className="mb-3"><input className="form-control" name="course" value={form.course} onChange={onChange} required /></div>
              <div className="mb-3"><input className="form-control" name="interests" value={form.interests} onChange={onChange} required /></div>
              <div className="mb-3"><textarea className="form-control" name="bio" rows="3" value={form.bio} onChange={onChange} /></div>
              <button className="btn btn-primary" type="submit">Save Changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfilePage;
