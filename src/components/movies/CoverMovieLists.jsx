import { useEffect, useState } from 'react';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import CoverMovieItems from './CoverMovieItems';

const AUTOPLAY_MS = 6000;

// Hero carousel showing the four most recently added movies.
function CoverMovieList({ movies }) {
  const slides = movies.slice(-4);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;

  const go = (step) => setIndex((i) => (i + step + slides.length) % slides.length);
  const arrowClass =
    'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/70 sm:grid';

  return (
    <section
      className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 min-[480px]:aspect-[4/3] sm:aspect-video"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      aria-roledescription="carousel"
      aria-label="New releases"
    >
      {slides.map((movie, i) => (
        <CoverMovieItems key={movie.id} {...movie} active={i === index} />
      ))}

      {slides.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} className={`${arrowClass} left-4`} aria-label="Previous slide">
            <BsChevronLeft />
          </button>
          <button type="button" onClick={() => go(1)} className={`${arrowClass} right-4`} aria-label="Next slide">
            <BsChevronRight />
          </button>
          <div className="absolute bottom-5 right-6 z-10 flex gap-2 sm:right-10">
            {slides.map((movie, i) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  i === index ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default CoverMovieList;
