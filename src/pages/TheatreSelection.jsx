import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export default function TheatreSelection({ theatres, booking, updateBooking }) {
  const navigate = useNavigate();
  const available = useMemo(
    () => theatres.filter((theatre) => theatre.location === booking.location),
    [theatres, booking.location]
  );

  return (
    <div className="page selection-page">
      <div className="page-header">
        <div>
          <h2>Select Theatre</h2>
          <p>Pick a theatre based on your chosen location.</p>
        </div>
      </div>
      {!booking.location ? (
        <p className="helper-text">Choose a location first.</p>
      ) : (
        <div className="select-list">
          {available.map((theatre) => (
            <button
              key={theatre.id}
              type="button"
              className={`list-card ${booking.theatreId === theatre.id ? 'active' : ''}`}
              onClick={() =>
                updateBooking({
                  theatreId: theatre.id,
                  screenId: null,
                  showtimeId: null,
                  seats: [],
                })
              }
            >
              <h4>{theatre.name}</h4>
              <p>{theatre.address}</p>
            </button>
          ))}
        </div>
      )}
      <div className="form-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/screens')}
          disabled={!booking.theatreId}
        >
          Continue to Screens
        </button>
      </div>
    </div>
  );
}
