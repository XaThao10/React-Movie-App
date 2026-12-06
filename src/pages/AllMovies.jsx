import { useEffect, useState } from 'react';
import MoviesList from '../components/movies/MovieLists';
import CoverMovieList from '../components/movies/CoverMovieLists';
import { fetchMovies } from '../lib/api';
import { CATEGORIES } from '../lib/categories';

const FILTERS = ['All', ...CATEGORIES];

function AllMovies() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadedMovies, setLoadedMovies] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchMovies()
      .then(setLoadedMovies)
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredMovies =
    activeCategory === 'All'
      ? loadedMovies
      : loadedMovies.filter((movie) => movie.category?.toLowerCase() === activeCategory.toLowerCase());

  if (isLoading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="size-12 animate-spin rounded-full border-4 border-white/10 border-t-accent" role="status" aria-label="Loading" />
      </div>
    );
  }

  if (error) {
    return <p className="py-20 text-center text-neutral-400">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-5">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">New Release</h1>
        <CoverMovieList movies={loadedMovies} />
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">All Movies</h2>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            {FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? 'border-accent bg-accent text-white shadow-lg shadow-accent/25'
                    : 'border-white/10 text-neutral-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredMovies.length > 0 ? (
          <MoviesList movies={filteredMovies} />
        ) : (
          <p className="py-16 text-center text-neutral-500">No {activeCategory.toLowerCase()} movies yet.</p>
        )}
      </section>
    </div>
  );
}

export default AllMovies;
