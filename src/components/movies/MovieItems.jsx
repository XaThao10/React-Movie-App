import { BsPlayFill, BsStarFill } from 'react-icons/bs';
import FavoriteButton from './FavoriteButton';

function MovieItems({ id, title, category, image, coverImage, rating, description }) {
  const movie = { id, title, category, image, coverImage, rating, description };

  return (
    <article className="@container group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/60 transition duration-300 hover:-translate-y-1 hover:border-white/10 hover:shadow-2xl hover:shadow-accent/10">
      <div className="relative aspect-[2/3] overflow-hidden bg-neutral-800">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <FavoriteButton movie={movie} overlay className="absolute left-2.5 top-2.5 size-9 @[12rem]:left-3 @[12rem]:top-3 @[12rem]:size-10" />
        {rating && (
          <span className="absolute right-2.5 top-2.5 flex @[12rem]:right-3 @[12rem]:top-3 items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold backdrop-blur">
            <BsStarFill className="text-amber-400" /> {rating}
          </span>
        )}
        {category && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full @[12rem]:bottom-3 @[12rem]:left-3 bg-accent/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3 @[12rem]:gap-3 @[12rem]:p-4">
        <h3 className="text-base font-semibold leading-tight @[12rem]:text-lg">{title}</h3>
        <p className="line-clamp-3 text-xs text-neutral-400 @[12rem]:text-sm">{description}</p>
        <button
          type="button"
          className="mt-auto flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-full bg-white px-2 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-neutral-200 @[12rem]:gap-1.5 @[12rem]:py-2.5 @[12rem]:text-sm"
        >
          <BsPlayFill className="text-base @[12rem]:text-lg" /> Watch Now
        </button>
      </div>
    </article>
  );
}

export default MovieItems;
