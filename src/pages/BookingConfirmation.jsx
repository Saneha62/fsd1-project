import { useLocation, Link } from 'react-router-dom';

export default function BookingConfirmation() {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <div className="page confirmation-page">
      <div className="confirmation-panel">
        <h2>Booking Confirmed</h2>
        {booking ? (
          <>
            <p>Your booking reference is <strong>{booking.id}</strong>.</p>
            <ul>
              <li><strong>Movie:</strong> {booking.movie}</li>
              <li><strong>Theatre:</strong> {booking.theatre}</li>
              <li><strong>Showtime:</strong> {booking.showtime}</li>
              <li><strong>Seats:</strong> {booking.seats.join(', ')}</li>
            </ul>
            <Link className="btn btn-primary" to="/dashboard">
              Back to Dashboard
            </Link>
          </>
        ) : (
          <p>No booking details found. Return to your dashboard to start a new booking.</p>
        )}
      </div>
    </div>
  );
}
