import { useContext } from 'react';
import { Link } from 'react-router';
import { BsHeart } from 'react-icons/bs';
import FavoritesContext from '../store/favorite-context';
import MovieLists from '../components/movies/MovieLists';

function Favorites() {
  const favoriteCtx = useContext(FavoritesContext);

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My Favorites</h1>

      {favoriteCtx.totalFavorites === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-white/10 py-20 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-white/5 text-2xl text-accent">
            <BsHeart />
          </span>
          <p className="text-neutral-400">No favorites, start adding!</p>
          <Link to="/" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200">
            Browse movies
          </Link>
        </div>
      ) : (
        <MovieLists movies={favoriteCtx.favorites} />
      )}
    </section>
  );
}

export default Favorites;
