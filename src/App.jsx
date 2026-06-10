import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext.jsx';
import { mockData } from './data/mockData.js';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MovieCatalog from './pages/MovieCatalog.jsx';
import MovieDetail from './pages/MovieDetail.jsx';
import LocationSelection from './pages/LocationSelection.jsx';
import TheatreSelection from './pages/TheatreSelection.jsx';
import ScreenSelection from './pages/ScreenSelection.jsx';
import ShowtimeSelection from './pages/ShowtimeSelection.jsx';
import SeatSelection from './pages/SeatSelection.jsx';
import BookingSummary from './pages/BookingSummary.jsx';
import BookingConfirmation from './pages/BookingConfirmation.jsx';
import UserProfile from './pages/UserProfile.jsx';
import UserSettings from './pages/UserSettings.jsx';
import BookingHistory from './pages/BookingHistory.jsx';
import OwnerDashboard from './pages/OwnerDashboard.jsx';
import AddEditMovie from './pages/AddEditMovie.jsx';
import ManageShows from './pages/ManageShows.jsx';
import ViewBookings from './pages/ViewBookings.jsx';
import ScreenManagement from './pages/ScreenManagement.jsx';
import SeatLayoutConfig from './pages/SeatLayoutConfig.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ManageUsers from './pages/ManageUsers.jsx';
import ManageTheatres from './pages/ManageTheatres.jsx';
import ApproveRequests from './pages/ApproveRequests.jsx';
import SystemOverview from './pages/SystemOverview.jsx';
import NotFound from './pages/NotFound.jsx';

const initialBooking = {
  movieId: null,
  location: null,
  theatreId: null,
  screenId: null,
  showtimeId: null,
  seats: [],
};

function App() {
  const [user, setUser] = useState(null);
  const [booking, setBooking] = useState(initialBooking);
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const navigate = useNavigate();

  const selectedMovie = useMemo(
    () => mockData.movies.find((movie) => movie.id === booking.movieId) || null,
    [booking.movieId]
  );

  const selectedTheatre = useMemo(
    () => mockData.theatres.find((theatre) => theatre.id === booking.theatreId) || null,
    [booking.theatreId]
  );

  const selectedScreen = useMemo(
    () => mockData.screens.find((screen) => screen.id === booking.screenId) || null,
    [booking.screenId]
  );

  const selectedShowtime = useMemo(
    () => mockData.showtimes.find((show) => show.id === booking.showtimeId) || null,
    [booking.showtimeId]
  );

  const login = ({ name, role }) => {
    setUser({ name, role });
    navigate('/dashboard');
  };

  const logout = () => {
    setUser(null);
    setBooking(initialBooking);
    navigate('/login');
  };

  const register = (data) => {
    setUser({ name: data.name, role: 'customer' });
    navigate('/dashboard');
  };

  const resetBooking = () => setBooking(initialBooking);

  const updateBooking = (patch) => setBooking((prev) => ({ ...prev, ...patch }));

  const confirmBooking = () => {
    const newBooking = {
      id: `BK-${Date.now()}`,
      user: user.name,
      movie: selectedMovie?.title,
      location: booking.location,
      theatre: selectedTheatre?.name,
      screen: selectedScreen?.name,
      showtime: selectedShowtime?.time,
      seats: booking.seats,
      status: 'Confirmed',
      date: new Date().toLocaleDateString(),
    };
    setConfirmedBookings((prev) => [newBooking, ...prev]);
    resetBooking();
    navigate('/confirmation', { state: { booking: newBooking } });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      <div className="app-shell">
        <Navbar user={user} />
        {user && <Sidebar role={user.role} />}
        <main className={`content-wrapper ${user ? 'with-sidebar' : ''}`}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard bookings={confirmedBookings} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/movies"
              element={
                <ProtectedRoute>
                  <MovieCatalog movies={mockData.movies} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/movies/:id"
              element={
                <ProtectedRoute>
                  <MovieDetail movies={mockData.movies} updateBooking={updateBooking} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/location"
              element={
                <ProtectedRoute>
                  <LocationSelection
                    locations={mockData.locations}
                    booking={booking}
                    updateBooking={updateBooking}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/theatres"
              element={
                <ProtectedRoute>
                  <TheatreSelection
                    theatres={mockData.theatres}
                    booking={booking}
                    updateBooking={updateBooking}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/screens"
              element={
                <ProtectedRoute>
                  <ScreenSelection
                    booking={booking}
                    updateBooking={updateBooking}
                    screens={mockData.screens}
                    theatres={mockData.theatres}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/showtimes"
              element={
                <ProtectedRoute>
                  <ShowtimeSelection
                    booking={booking}
                    updateBooking={updateBooking}
                    showtimes={mockData.showtimes}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/seats"
              element={
                <ProtectedRoute>
                  <SeatSelection booking={booking} updateBooking={updateBooking} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/summary"
              element={
                <ProtectedRoute>
                  <BookingSummary
                    booking={booking}
                    selectedMovie={selectedMovie}
                    selectedTheatre={selectedTheatre}
                    selectedScreen={selectedScreen}
                    selectedShowtime={selectedShowtime}
                    confirmBooking={confirmBooking}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/confirmation"
              element={
                <ProtectedRoute>
                  <BookingConfirmation />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <UserProfile user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <UserSettings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <BookingHistory bookings={confirmedBookings} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/dashboard"
              element={
                <ProtectedRoute requireRole="owner">
                  <OwnerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/add-movie"
              element={
                <ProtectedRoute requireRole="owner">
                  <AddEditMovie />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/manage-shows"
              element={
                <ProtectedRoute requireRole="owner">
                  <ManageShows />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/bookings"
              element={
                <ProtectedRoute requireRole="owner">
                  <ViewBookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/screen-management"
              element={
                <ProtectedRoute requireRole="owner">
                  <ScreenManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/owner/seat-layout"
              element={
                <ProtectedRoute requireRole="owner">
                  <SeatLayoutConfig />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requireRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute requireRole="admin">
                  <ManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/theatres"
              element={
                <ProtectedRoute requireRole="admin">
                  <ManageTheatres />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/requests"
              element={
                <ProtectedRoute requireRole="admin">
                  <ApproveRequests />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute requireRole="admin">
                  <SystemOverview />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  );
}

export default App;
