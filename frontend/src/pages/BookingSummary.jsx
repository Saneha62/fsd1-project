import { useNavigate } from 'react-router-dom';

export default function BookingSummary({ booking, selectedMovie, selectedTheatre, selectedScreen, selectedShowtime, confirmBooking }) {
  const navigate = useNavigate();

  return (
    <div className="page summary-page">
      <div className="page-header">
        <div>
          <h2>Booking Summary</h2>
          <p>Review your selection before confirming the booking.</p>
        </div>
      </div>
      <div className="summary-card">
        <div>
          <h3>{selectedMovie?.title || 'Select a movie'}</h3>
          <p>{selectedMovie?.genre}</p>
          <p>{selectedMovie?.duration}</p>
        </div>
        <div className="summary-row">
          <span>Location</span>
          <strong>{booking.location || 'TBD'}</strong>
        </div>
        <div className="summary-row">
          <span>Theatre</span>
          <strong>{selectedTheatre?.name || 'TBD'}</strong>
        </div>
        <div className="summary-row">
          <span>Screen</span>
          <strong>{selectedScreen?.name || 'TBD'}</strong>
        </div>
        <div className="summary-row">
          <span>Showtime</span>
          <strong>{selectedShowtime?.time || 'TBD'}</strong>
        </div>
        <div className="summary-row">
          <span>Seats</span>
          <strong>{booking.seats.length > 0 ? booking.seats.join(', ') : 'None'}</strong>
        </div>
        <div className="summary-row">
          <span>Total</span>
          <strong>₹{selectedShowtime ? selectedShowtime.price * booking.seats.length : 0}</strong>
        </div>
      </div>
      <div className="form-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/seats')}>
          Change Seats
        </button>
        <button className="btn btn-primary" onClick={confirmBooking} disabled={!booking.seats.length}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
