import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.jsx';

export default function Dashboard({ bookings }) {
  const { user } = useContext(AuthContext);

  return (
    <div className="page dashboard-page">
      <div className="dashboard-intro">
        <h2>Welcome, {user?.name}</h2>
        <p>Choose your next experience in CineVerse.</p>
      </div>
      <div className="dashboard-actions">
        <Link to="/movies" className="card-card">
          <h3>Browse Movies</h3>
          <p>Find top movies to watch tonight.</p>
        </Link>
        <Link to="/location" className="card-card">
          <h3>Select Location</h3>
          <p>Pick the nearest cinema near you.</p>
        </Link>
        <Link to="/history" className="card-card">
          <h3>Booking History</h3>
          <p>Review your previous bookings.</p>
        </Link>
        <Link to="/profile" className="card-card">
          <h3>Your Profile</h3>
          <p>Update your preferences and settings.</p>
        </Link>
      </div>
      <section className="recent-bookings">
        <h3>Recent Confirmations</h3>
        {bookings.length === 0 ? (
          <p>No bookings yet. Start by choosing a movie.</p>
        ) : (
          <ul>
            {bookings.slice(0, 3).map((booking) => (
              <li key={booking.id}>
                <strong>{booking.movie}</strong> at {booking.theatre} • {booking.showtime}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
