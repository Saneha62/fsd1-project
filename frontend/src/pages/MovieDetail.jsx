import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function MovieDetail({ movies, updateBooking }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === id);

  useEffect(() => {
    if (movie) {
      updateBooking({ movieId: movie.id });
    }
  }, [movie]);

  if (!movie) {
    return (
      <div className="page page-empty">
        <h2>Movie not found</h2>
      </div>
    );
  }

  return (
    <div className="page movie-detail-page">
      <div className="detail-header">
        <img src={movie.image} alt={movie.title} />
        <div className="detail-summary">
          <h2>{movie.title}</h2>
          <p className="chip">{movie.genre}</p>
          <p>{movie.description}</p>
          <p>
            <strong>Duration:</strong> {movie.duration}
          </p>
          <p>
            <strong>Rating:</strong> ⭐ {movie.rating}
          </p>
          <p>
            <strong>Cast:</strong> {movie.cast.join(', ')}
          </p>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={() => navigate('/movies')}>
              Back to Catalog
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/location')}>
              Continue Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
