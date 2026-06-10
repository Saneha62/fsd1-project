import MovieCard from '../components/MovieCard.jsx';

export default function MovieCatalog({ movies }) {
  return (
    <div className="page movie-catalog-page">
      <header className="page-header">
        <div>
          <h2>Movie Catalog</h2>
          <p>Browse available movies and start your booking journey.</p>
        </div>
      </header>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
