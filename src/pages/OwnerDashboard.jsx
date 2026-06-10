import { Link } from 'react-router-dom';

export default function OwnerDashboard() {
  return (
    <div className="page dashboard-page">
      <div className="dashboard-intro">
        <h2>Theatre Owner Dashboard</h2>
        <p>Manage movies, shows, and bookings from a single panel.</p>
      </div>
      <div className="dashboard-actions">
        <Link to="/owner/add-movie" className="card-card">
          <h3>Add / Edit Movie</h3>
        </Link>
        <Link to="/owner/manage-shows" className="card-card">
          <h3>Manage Shows</h3>
        </Link>
        <Link to="/owner/bookings" className="card-card">
          <h3>View Bookings</h3>
        </Link>
        <Link to="/owner/screen-management" className="card-card">
          <h3>Screen Management</h3>
        </Link>
        <Link to="/owner/seat-layout" className="card-card">
          <h3>Seat Layout Config</h3>
        </Link>
      </div>
    </div>
  );
}
