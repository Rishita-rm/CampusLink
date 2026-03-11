import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    course: '',
    interests: '',
    bio: '',
  });
  const [error, setError] = useState('');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { data } = await api.post('/auth/register', form);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h2 className="mb-3">Create Student Account</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={onSubmit}>
              <div className="row g-3">
                <div className="col-md-6"><input className="form-control" name="fullName" placeholder="Full Name" onChange={onChange} required /></div>
                <div className="col-md-6"><input className="form-control" name="email" type="email" placeholder="University Email" onChange={onChange} required /></div>
                <div className="col-md-6"><input className="form-control" name="password" type="password" placeholder="Password" onChange={onChange} required /></div>
                <div className="col-md-6"><input className="form-control" name="confirmPassword" type="password" placeholder="Confirm Password" onChange={onChange} required /></div>
                <div className="col-md-6"><input className="form-control" name="course" placeholder="Course / Module" onChange={onChange} required /></div>
                <div className="col-md-6"><input className="form-control" name="interests" placeholder="Interests (comma-separated)" onChange={onChange} required /></div>
                <div className="col-12"><textarea className="form-control" name="bio" rows="3" placeholder="Short bio (optional)" onChange={onChange} /></div>
              </div>
              <button className="btn btn-primary mt-3" type="submit">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
