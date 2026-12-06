const BASE_URL = import.meta.env.VITE_FIREBASE_URL;
const MOVIES_URL = `${BASE_URL}/movies.json`;

// Vite bakes env vars in at build time, so a missing one breaks every request.
function assertConfigured() {
  if (!BASE_URL) {
    throw new Error('VITE_FIREBASE_URL is not set. Add it to your environment and rebuild.');
  }
}

// Firebase returns an object keyed by id; turn it into an array of movies.
export async function fetchMovies() {
  assertConfigured();
  const response = await fetch(MOVIES_URL);
  if (!response.ok) throw new Error('Could not load movies.');
  const data = await response.json();
  return Object.entries(data ?? {}).map(([id, movie]) => ({ id, ...movie }));
}

export async function addMovie(movie) {
  assertConfigured();
  const response = await fetch(MOVIES_URL, {
    method: 'POST',
    body: JSON.stringify(movie),
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('Could not save movie.');
}
