import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ScreenSelection({ booking, updateBooking, screens, theatres }) {
  const navigate = useNavigate();
  const theatre = theatres.find((theatreItem) => theatreItem.id === booking.theatreId);
  const availableScreens = useMemo(
    () => screens.filter((screen) => theatre?.screens.includes(screen.id)),
    [screens, theatre]
  );

  return (
    <div className="page selection-page">
      <div className="page-header">
        <div>
          <h2>Select Screen</h2>
          <p>Choose the best screen experience for your session.</p>
        </div>
      </div>
      {!booking.theatreId ? (
        <p className="helper-text">Select a theatre first.</p>
      ) : availableScreens.length === 0 ? (
        <p className="helper-text">No screens found for this theatre.</p>
      ) : (
        <div className="select-list">
          {availableScreens.map((screen) => (
            <button
              key={screen.id}
              type="button"
              className={`list-card ${booking.screenId === screen.id ? 'active' : ''}`}
              onClick={() =>
                updateBooking({
                  screenId: screen.id,
                  showtimeId: null,
                  seats: [],
                })
              }
            >
              <h4>{screen.name}</h4>
              <p>{screen.type}</p>
              <p>{screen.capacity} seats</p>
            </button>
          ))}
        </div>
      )}
      <div className="form-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/showtimes')}
          disabled={!booking.screenId}
        >
          Continue to Showtimes
        </button>
      </div>
    </div>
  );
}
