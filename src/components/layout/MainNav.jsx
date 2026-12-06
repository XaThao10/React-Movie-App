import { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { BsFilm, BsList, BsXLg } from 'react-icons/bs';
import FavoritesContext from '../../store/favorite-context';

const links = [
  { to: '/', label: 'All Movies', end: true },
  { to: '/new-movie', label: 'New Movies' },
  { to: '/favorites', label: 'My Favorites', badge: true },
];

function navClass({ isActive }) {
  return [
    'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-white/10 text-white' : 'text-neutral-400 hover:bg-white/5 hover:text-white',
  ].join(' ');
}

function MainNav() {
  const favoriteCtx = useContext(FavoritesContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = links.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.end} className={navClass} onClick={() => setMenuOpen(false)}>
      {link.label}
      {link.badge && (
        <span className="grid min-w-6 place-items-center rounded-full bg-accent px-1.5 py-0.5 text-xs font-semibold text-white">
          {favoriteCtx.totalFavorites}
        </span>
      )}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-neutral-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-white">
            <BsFilm />
          </span>
          MOVIES<span className="text-accent">HUB</span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">{navLinks}</div>

        <button
          type="button"
          className="rounded-lg p-2 text-xl text-neutral-300 hover:bg-white/5 sm:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <BsXLg /> : <BsList />}
        </button>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-1 border-t border-white/5 px-4 py-3 sm:hidden">{navLinks}</div>
      )}
    </header>
  );
}

export default MainNav;
