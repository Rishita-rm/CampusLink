import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await api.get('/users/profile');
      setProfile(data);
    };

    fetchProfile();
  }, []);

  if (!profile) return <div>Loading profile...</div>;

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h2>{profile.full_name}</h2>
        <p className="mb-1"><strong>Email:</strong> {profile.email}</p>
        <p className="mb-1"><strong>Course:</strong> {profile.course}</p>
        <p className="mb-1"><strong>Interests:</strong> {profile.interests}</p>
        <p className="mb-3"><strong>Bio:</strong> {profile.bio || 'No bio added yet.'}</p>
        <Link className="btn btn-primary" to="/profile/edit">Edit Profile</Link>
      </div>
    </div>
  );
}

export default ProfilePage;
