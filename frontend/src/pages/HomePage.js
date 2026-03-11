import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="hero-card p-4 p-md-5 rounded-4">
      <h1 className="display-6 fw-bold mb-3">CampusLink</h1>
      <p className="lead mb-4">
        A secure university community web app to help students discover study buddies, join campus events,
        and stay engaged beyond the classroom.
      </p>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="feature-card p-3 h-100">
            <h5>Find Study Buddies</h5>
            <p className="mb-0">Match by course or shared interests and send connection requests in seconds.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature-card p-3 h-100">
            <h5>Explore Events</h5>
            <p className="mb-0">Browse upcoming events and bookmark what matters to your student life.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature-card p-3 h-100">
            <h5>Simple and Secure</h5>
            <p className="mb-0">JWT authentication and role-based admin controls keep the app safe and focused.</p>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <Link className="btn btn-primary" to="/register">Get Started</Link>
        <Link className="btn btn-outline-primary" to="/login">Student Login</Link>
        <Link className="btn btn-outline-secondary" to="/admin/login">Admin Login</Link>
      </div>
    </div>
  );
}

export default HomePage;
