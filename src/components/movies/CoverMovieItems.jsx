import { BsPlayFill, BsStarFill } from 'react-icons/bs';
import FavoriteButton from './FavoriteButton';

// A single full-width slide in the "New Release" hero carousel.
function CoverMovieItems({ id, title, category, image, coverImage, rating, description, active }) {
  const movie = { id, title, category, image, coverImage, rating, description };

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      aria-hidden={!active}
    >
      <img src={coverImage || image} alt={title} className="size-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 via-40% to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent via-50% to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex max-w-3xl flex-col gap-3 p-6 pb-12 sm:px-20 sm:pb-14">
        <div className="flex items-center gap-3 text-sm text-neutral-300">
          {category && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
              {category}
            </span>
          )}
          {rating && (
            <span className="flex items-center gap-1">
              <BsStarFill className="text-amber-400" /> {rating}
            </span>
          )}
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
        <div className="hidden sm:block">
          <p className="line-clamp-2 text-neutral-300">{description}</p>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            tabIndex={active ? 0 : -1}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
          >
            <BsPlayFill className="text-lg" /> Watch Now
          </button>
          <FavoriteButton movie={movie} className="size-11" />
        </div>
      </div>
    </div>
  );
}

export default CoverMovieItems;
