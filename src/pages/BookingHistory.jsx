export default function BookingHistory({ bookings }) {
  return (
    <div className="page history-page">
      <div className="page-header">
        <div>
          <h2>Booking History</h2>
          <p>View your confirmed bookings in CineVerse.</p>
        </div>
      </div>
      <div className="history-list">
        {bookings.length === 0 ? (
          <p>No Bookings Yet. Start a new booking today.</p>
        ) : (
          bookings.map((booking) => (
            <div className="history-card" key={booking.id}>
              <h4>{booking.movie}</h4>
              <p>{booking.theatre} • {booking.showtime}</p>
              <p>Seats: {booking.seats.join(', ')}</p>
              <p>Status: {booking.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
