export default function ScreenManagement() {
  return (
    <div className="page owner-page">
      <div className="page-header">
        <div>
          <h2>Screen Management</h2>
          <p>Manage screen names, descriptions, and seating capacity.</p>
        </div>
      </div>
      <div className="owner-grid">
        <div className="owner-card">
          <h3>Audi 1</h3>
          <p>IMAX • 40 seats</p>
        </div>
        <div className="owner-card">
          <h3>Audi 2</h3>
          <p>Standard • 32 seats</p>
        </div>
      </div>
    </div>
  );
}
