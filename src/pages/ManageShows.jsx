export default function ManageShows() {
  return (
    <div className="page owner-page">
      <div className="page-header">
        <div>
          <h2>Manage Shows</h2>
          <p>Create and update show timings for each screen.</p>
        </div>
      </div>
      <div className="owner-grid">
        <div className="owner-card">
          <h3>Upcoming Show</h3>
          <p>Screen 1 • 10:00 AM</p>
        </div>
        <div className="owner-card">
          <h3>Upcoming Show</h3>
          <p>Screen 2 • 1:30 PM</p>
        </div>
      </div>
    </div>
  );
}
