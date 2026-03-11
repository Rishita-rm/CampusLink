import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function AdminLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { data } = await api.post('/auth/login', form);

      if (data.user.role !== 'admin') {
        setError('Admin credentials required.');
        return;
      }

      login(data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h2 className="mb-3">Admin Login</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={onSubmit}>
              <div className="mb-3"><input className="form-control" name="email" type="email" placeholder="Admin Email" onChange={onChange} required /></div>
              <div className="mb-3"><input className="form-control" name="password" type="password" placeholder="Password" onChange={onChange} required /></div>
              <button className="btn btn-primary" type="submit">Login as Admin</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLoginPage;
