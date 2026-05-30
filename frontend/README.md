# VintageMap frontend

React 19 plus TypeScript plus Vite. This is the interactive map and
recommendation UI. It talks to the Flask backend in `../backend` over HTTP.

## Quickstart

You need both the backend and this frontend running. The frontend proxies
`/api` to the Flask backend on port 5050.

```bash
# Terminal 1: backend (from repo root)
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python run.py            # http://localhost:5050

# Terminal 2: frontend (from repo root)
cd frontend
npm install
npm run dev              # http://localhost:5173
```

Open http://localhost:5173 and pick a year.

## Scripts

- `npm run dev` starts the Vite dev server with hot reload.
- `npm run build` type checks with `tsc -b` then builds to `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## Configuration

- `VITE_API_URL` sets the backend base URL. It defaults to `/api`, which the
  Vite dev server proxies to `http://localhost:5050` (see `vite.config.ts`).
  In production the Flask app serves the built frontend, so `/api` resolves on
  the same origin.

## Key files

- `src/App.tsx` orchestrates the flow: date input, parallel fetch, map and card.
- `src/api/client.ts` wraps every backend endpoint and surfaces a readable
  error when the backend is unreachable.
- `src/components/DateInput/` is the year picker.
- `src/components/Map/WineMap.tsx` is the Leaflet region heatmap.
- `src/components/Recommendation/RecommendationCard.tsx` shows the wine pick.

See the repo root `CLAUDE.md` for the full architecture and deployment notes.
