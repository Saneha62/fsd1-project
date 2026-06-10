import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page page-empty">
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/dashboard" className="btn btn-primary">
        Go to Dashboard
      </Link>
    </div>
  );
}
