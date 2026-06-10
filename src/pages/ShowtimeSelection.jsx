import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ShowtimeSelection({ booking, updateBooking, showtimes }) {
  const navigate = useNavigate();
  const available = useMemo(
    () => showtimes.filter((show) => show.screenId === booking.screenId),
    [booking.screenId, showtimes]
  );

  return (
    <div className="page selection-page">
      <div className="page-header">
        <div>
          <h2>Select Showtime</h2>
          <p>Pick a showtime for your preferred movie and screen.</p>
        </div>
      </div>
      <div className="select-list">
        {available.map((show) => (
          <button
            key={show.id}
            type="button"
            className={`list-card ${booking.showtimeId === show.id ? 'active' : ''}`}
            onClick={() => updateBooking({ showtimeId: show.id })}
          >
            <h4>{show.time}</h4>
            <p>Price: ₹{show.price}</p>
          </button>
        ))}
      </div>
      <div className="form-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/seats')}
          disabled={!booking.showtimeId}
        >
          Choose Seats
        </button>
      </div>
    </div>
  );
}
