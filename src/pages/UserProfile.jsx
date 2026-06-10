import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.jsx';

export default function UserProfile() {
  const { user } = useContext(AuthContext);

  return (
    <div className="page profile-page">
      <div className="page-header">
        <div>
          <h2>User Profile</h2>
          <p>Review and update your CineVerse profile details.</p>
        </div>
      </div>
      <div className="profile-card">
        <div>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Role:</strong> {user?.role}</p>
          <p><strong>Email:</strong> {user?.role}@cineverse.com</p>
        </div>
      </div>
    </div>
  );
}
