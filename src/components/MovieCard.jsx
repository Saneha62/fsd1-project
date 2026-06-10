import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-card-body">
        <h3>{movie.title}</h3>
        <p>{movie.genre} • {movie.duration}</p>
        <p className="rating">⭐ {movie.rating}</p>
        <Link to={`/movies/${movie.id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}
