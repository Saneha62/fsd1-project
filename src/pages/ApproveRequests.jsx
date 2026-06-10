import { mockData } from '../data/mockData.js';

export default function ApproveRequests() {
  return (
    <div className="page admin-page">
      <div className="page-header">
        <div>
          <h2>Approve Theatre Requests</h2>
          <p>Review requests from theatre owners before publishing.</p>
        </div>
      </div>
      <div className="admin-table">
        {mockData.pendingTheatreRequests.map((request) => (
          <div className="admin-row" key={request.id}>
            <div>{request.name}</div>
            <div>{request.owner}</div>
            <div>{request.location}</div>
            <div>{request.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
