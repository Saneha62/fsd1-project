import { mockData } from '../data/mockData.js';

export default function ManageUsers() {
  return (
    <div className="page admin-page">
      <div className="page-header">
        <div>
          <h2>Manage Users</h2>
          <p>Review and manage user accounts across CineVerse.</p>
        </div>
      </div>
      <div className="admin-table">
        {mockData.users.map((user) => (
          <div className="admin-row" key={user.id}>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
