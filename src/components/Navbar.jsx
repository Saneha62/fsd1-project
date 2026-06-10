import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.jsx';

export default function Navbar({ user }) {
  const { logout } = useContext(AuthContext);

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">CineVerse</Link>
      </div>
      <nav className="navbar-links">
        <Link to="/movies">Movies</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/history">History</Link>
        {user?.role === 'owner' && <Link to="/owner/dashboard">Owner</Link>}
        {user?.role === 'admin' && <Link to="/admin/dashboard">Admin</Link>}
      </nav>
      <div className="navbar-user">
        {user ? (
          <>
            <span>{user.name}</span>
            <button className="btn btn-secondary" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
