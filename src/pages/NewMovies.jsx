import { useState } from 'react';
import { useNavigate } from 'react-router';
import NewMovieForm from '../components/movies/NewMovieForm';
import { addMovie } from '../lib/api';

function NewMovies() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function addMoviesHandler(movieData) {
    setSubmitting(true);
    setError(null);
    try {
      await addMovie(movieData);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Add New Movie</h1>
        <p className="mt-2 text-neutral-400">Add a title to the collection. It will show up on the home page.</p>
      </div>
      {error && <p className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent-soft">{error}</p>}
      <NewMovieForm onAddMovies={addMoviesHandler} submitting={submitting} />
    </section>
  );
}

export default NewMovies;
