export default function Seat({ seat, onSelect }) {
  const stateClass = seat.status === 'booked' ? 'seat-booked' : seat.selected ? 'seat-selected' : 'seat-available';

  return (
    <button
      type="button"
      className={`seat ${stateClass}`}
      disabled={seat.status === 'booked'}
      onClick={() => onSelect(seat.id)}
      aria-label={`Seat ${seat.label}`}
    >
      {seat.label}
    </button>
  );
}
