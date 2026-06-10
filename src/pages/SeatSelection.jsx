import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Seat from '../components/Seat.jsx';

const generateSeats = () => {
  const seats = [];
  const rows = ['A', 'B', 'C', 'D', 'E'];
  rows.forEach((row) => {
    for (let n = 1; n <= 6; n += 1) {
      seats.push({
        id: `${row}${n}`,
        label: `${row}${n}`,
        status: Math.random() < 0.18 ? 'booked' : 'available',
      });
    }
  });
  return seats;
};

export default function SeatSelection({ booking, updateBooking }) {
  const navigate = useNavigate();
  const seats = useMemo(generateSeats, []);
  const selectedSeats = booking.seats;

  const mappedSeats = seats.map((seat) => ({
    ...seat,
    selected: selectedSeats.includes(seat.id),
  }));

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      updateBooking({ seats: selectedSeats.filter((id) => id !== seatId) });
    } else {
      updateBooking({ seats: [...selectedSeats, seatId] });
    }
  };

  return (
    <div className="page seat-selection-page">
      <div className="page-header">
        <div>
          <h2>Select Seats</h2>
          <p>Select seats from the layout below.</p>
        </div>
      </div>
      <div className="seat-grid">
        {mappedSeats.map((seat) => (
          <Seat key={seat.id} seat={seat} onSelect={toggleSeat} />
        ))}
      </div>
      <div className="seat-legend">
        <span>
          <strong>Available</strong>
        </span>
        <span>
          <strong>Selected</strong>
        </span>
        <span>
          <strong>Booked</strong>
        </span>
      </div>
      <div className="form-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/summary')}
          disabled={selectedSeats.length === 0}
        >
          Continue to Summary
        </button>
      </div>
    </div>
  );
}
