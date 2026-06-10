import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="page dashboard-page">
      <div className="dashboard-intro">
        <h2>Admin Dashboard</h2>
        <p>Monitor users, theatres, and pending approvals from here.</p>
      </div>
      <div className="dashboard-actions">
        <Link to="/admin/users" className="card-card">
          <h3>Manage Users</h3>
        </Link>
        <Link to="/admin/theatres" className="card-card">
          <h3>Manage Theatres</h3>
        </Link>
        <Link to="/admin/requests" className="card-card">
          <h3>Approve Requests</h3>
        </Link>
        <Link to="/admin/reports" className="card-card">
          <h3>System Overview</h3>
        </Link>
      </div>
    </div>
  );
}
