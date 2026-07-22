# VintageMap frontend

React 19 plus TypeScript plus Vite. This is the interactive map and
recommendation UI. It prefers the Flask API when one is available, then falls
back to versioned static year snapshots generated from the same service logic.

## Quickstart

The core product runs from the frontend alone.

```bash
# From the repo root
cd frontend
npm install
npm run dev              # http://localhost:5173
```

Open http://localhost:5173 and pick a year.

To test the optional live API, run `backend/run.py` on port 5050. Vite proxies
`/api` there automatically. If that service is absent, the client loads the
matching file from `public/data/years/`.

## Scripts

- `npm run dev` starts the Vite dev server with hot reload.
- `npm run build` type checks with `tsc -b` then builds to `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.
- `python3 ../scripts/build_static_years.py` regenerates all 54 API-compatible
  year snapshots from the backend's curated source data.

## Configuration

- `VITE_API_URL` sets the backend base URL. It defaults to `/api`, which the
  Vite dev server proxies to `http://localhost:5050` (see `vite.config.ts`).
  A missing or failed API request falls back to the bundled year snapshot.
- Vercel deploys the static Vite output. Flask remains available for local
  development or a future dedicated API host, but it is not a production
  dependency.

## Key files

- `src/App.tsx` orchestrates the flow: date input, parallel fetch, map and card.
- `src/api/client.ts` wraps every backend endpoint and selects the static
  fallback when the backend is unreachable.
- `src/components/DateInput/` is the year picker.
- `src/components/Map/WineMap.tsx` is the Leaflet region heatmap.
- `src/components/Recommendation/RecommendationCard.tsx` shows the wine pick.

See the repo root `CLAUDE.md` for the full architecture and deployment notes.
