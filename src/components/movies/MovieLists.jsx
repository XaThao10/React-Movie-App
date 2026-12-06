import MovieItems from './MovieItems';

function MovieList({ movies }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieItems key={movie.id} {...movie} />
      ))}
    </div>
  );
}

export default MovieList;
