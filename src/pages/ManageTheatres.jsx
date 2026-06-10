import { mockData } from '../data/mockData.js';

export default function ManageTheatres() {
  return (
    <div className="page admin-page">
      <div className="page-header">
        <div>
          <h2>Manage Theatres</h2>
          <p>Approve or update theatre listings in the system.</p>
        </div>
      </div>
      <div className="admin-table">
        {mockData.theatres.map((theatre) => (
          <div className="admin-row" key={theatre.id}>
            <div>{theatre.name}</div>
            <div>{theatre.location}</div>
            <div>{theatre.address}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
