import { BsPlayFill, BsStarFill } from 'react-icons/bs';
import FavoriteButton from './FavoriteButton';

function MovieItems({ id, title, category, image, coverImage, rating, description }) {
  const movie = { id, title, category, image, coverImage, rating, description };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/60 transition duration-300 hover:-translate-y-1 hover:border-white/10 hover:shadow-2xl hover:shadow-accent/10">
      <div className="relative aspect-[2/3] overflow-hidden bg-neutral-800">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        {rating && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold backdrop-blur">
            <BsStarFill className="text-amber-400" /> {rating}
          </span>
        )}
        {category && (
          <span className="absolute bottom-3 left-3 rounded-full bg-accent/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        <p className="line-clamp-3 text-sm text-neutral-400">{description}</p>
        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
          >
            <BsPlayFill className="text-lg" /> Watch Now
          </button>
          <FavoriteButton movie={movie} />
        </div>
      </div>
    </article>
  );
}

export default MovieItems;
