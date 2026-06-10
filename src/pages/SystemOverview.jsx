export default function SystemOverview() {
  return (
    <div className="page admin-page">
      <div className="page-header">
        <div>
          <h2>System Overview</h2>
          <p>Monitor bookings, user growth, and theatre performance.</p>
        </div>
      </div>
      <div className="reports-grid">
        <div className="report-card">
          <h3>Users</h3>
          <p>1,280 Registered</p>
        </div>
        <div className="report-card">
          <h3>Theatres</h3>
          <p>58 Active</p>
        </div>
        <div className="report-card">
          <h3>Bookings</h3>
          <p>4,120 Confirmed</p>
        </div>
      </div>
    </div>
  );
}
