export default function ViewBookings() {
  return (
    <div className="page owner-page">
      <div className="page-header">
        <div>
          <h2>View Bookings</h2>
          <p>See the latest customer booking activity for your shows.</p>
        </div>
      </div>
      <div className="booking-list">
        <div className="booking-card">
          <h4>Starlight Chase</h4>
          <p>7:00 PM • Screen 1 • Seats A1, A2</p>
        </div>
        <div className="booking-card">
          <h4>Midnight Melody</h4>
          <p>4:15 PM • Screen 2 • Seats B3, B4</p>
        </div>
      </div>
    </div>
  );
}
