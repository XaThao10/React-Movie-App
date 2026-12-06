# Movies Hub

A small React app for browsing, filtering and favoriting movies, backed by a Firebase Realtime Database.

**Stack:** React 19 · React Router · Tailwind CSS v4 · Vite

## Features

- **New Release carousel** of the four most recently added movies
- **Category filter** (All, Action, Family, Fantasy, Horror)
- **Add a movie** with a form that POSTs to Firebase
- **Favorites**: add and remove movies, with a live count in the nav (kept in React context)

## Getting started

```bash
npm install
cp .env.example .env.local   # then set VITE_FIREBASE_URL
npm run dev
```

| Script            | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Build for production into `dist` |
| `npm run preview` | Serve the production build       |

## Project structure

```
src/
  components/
    layout/      Layout and navigation
    movies/      Cards, grid, hero carousel, form, favorite button
  lib/           Firebase API calls and the category list
  pages/         All Movies, New Movie, Favorites
  store/         Favorites context
```

## Deploying to Netlify

`netlify.toml` sets the build command (`npm run build`) and publish folder (`dist`).
`public/_redirects` sends every path to `index.html`, so refreshing or linking straight to
`/favorites` or `/new-movie` works instead of returning a 404.

Add `VITE_FIREBASE_URL` under **Site configuration → Environment variables** before deploying.
