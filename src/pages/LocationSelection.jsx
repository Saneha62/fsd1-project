import { useNavigate } from 'react-router-dom';

export default function LocationSelection({ locations, booking, updateBooking }) {
  const navigate = useNavigate();

  return (
    <div className="page selection-page">
      <div className="page-header">
        <div>
          <h2>Select Location</h2>
          <p>Choose the city area where you want to watch the movie.</p>
        </div>
      </div>
      <div className="select-list">
        {locations.map((location) => (
          <button
            key={location}
            type="button"
            className={`list-card ${booking.location === location ? 'active' : ''}`}
            onClick={() =>
              updateBooking({
                location,
                theatreId: null,
                screenId: null,
                showtimeId: null,
                seats: [],
              })
            }
          >
            {location}
          </button>
        ))}
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" onClick={() => navigate('/theatres')} disabled={!booking.location}>
          Continue to Theatres
        </button>
      </div>
    </div>
  );
}
