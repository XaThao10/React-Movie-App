import { useContext } from 'react';
import { BsHeart, BsHeartFill } from 'react-icons/bs';
import FavoritesContext from '../../store/favorite-context';

// Toggles a movie in and out of favorites.
// `overlay` gives it a dark glass background so it reads on top of an image.
function FavoriteButton({ movie, overlay = false, className = 'size-10' }) {
  const favoriteCtx = useContext(FavoritesContext);
  const isFavorite = favoriteCtx.itemIsFavorite(movie.id);

  function toggleFavoriteStatusHandler() {
    if (isFavorite) {
      favoriteCtx.removeFavorite(movie.id);
    } else {
      favoriteCtx.addFavorite(movie);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleFavoriteStatusHandler}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      className={`grid shrink-0 cursor-pointer place-items-center rounded-full border transition-all active:scale-90 ${
        isFavorite
          ? 'border-accent bg-accent text-white hover:bg-accent/80'
          : overlay
            ? 'border-white/20 bg-black/50 text-white backdrop-blur hover:border-accent hover:text-accent'
            : 'border-white/15 bg-white/5 text-neutral-200 hover:border-accent hover:text-accent'
      } ${className}`}
    >
      {isFavorite ? <BsHeartFill /> : <BsHeart />}
    </button>
  );
}

export default FavoriteButton;
