import { createContext, useState } from 'react';

const FavoritesContext = createContext({
  favorites: [],
  totalFavorites: 0,
  addFavorite: (favoriteMovie) => {},
  removeFavorite: (movieId) => {},
  itemIsFavorite: (movieId) => {},
});

export function FavoritesContextProvider({ children }) {
  const [userFavorites, setUserFavorites] = useState([]);

  function addFavoriteHandler(favoriteMovie) {
    setUserFavorites((prev) => prev.concat(favoriteMovie));
  }

  function removeFavoriteHandler(movieId) {
    setUserFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  }

  function itemIsFavoriteHandler(movieId) {
    return userFavorites.some((movie) => movie.id === movieId);
  }

  const context = {
    favorites: userFavorites,
    totalFavorites: userFavorites.length,
    addFavorite: addFavoriteHandler,
    removeFavorite: removeFavoriteHandler,
    itemIsFavorite: itemIsFavoriteHandler,
  };

  return <FavoritesContext value={context}>{children}</FavoritesContext>;
}

export default FavoritesContext;
