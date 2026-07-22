# VintageMap, Audience Pass Suggestions

## AAA relaunch update, 2026-07-22

The dead production API blocker described below is resolved in HEAD. The Vite
client now falls back to 54 static year snapshots generated from the same
curated backend data and service logic. Shared links, maps, harvest reports,
and recommendations work on the existing Vercel host without Railway. The
older notes remain below as historical context; their deploy-blocker wording
is superseded by this update.

Last refreshed 2026-05-30. Builds on the prior pass, which fixed the cryptic
fetch error and shipped honest error copy, OG card, and metadata. This pass
confirms data honesty in HEAD, flags the still-pending deploy, and lands one
safe additive win.

## Shipped wave 2 (2026-05-30)

- "How scores work" inline explainer near the featured-regions scale note
  (`frontend/src/App.tsx`, `frontend/src/App.css`). A native details/summary
  block, no extra JS, explains the 0 to 100 scale is drawn from published
  vintage charts and critic consensus (Berry Bros and Rudd, Jeb Dunnuck, Wine
  Spectator) plus manual curation, not a tasting we ran. Helps a first-time
  r/wine visitor trust the numbers before they screenshot and share. This is
  plan item 7. Also fixed an en dash in the scale note to "80 to 89".
- Replaced the boilerplate Vite template `frontend/README.md` with a real
  one-screen quickstart matching root `CLAUDE.md`. Helps the self-hosting
  evangelist who arrives via the GitHub recovery link. This is plan item 2.
- Verified in HEAD: the og:image is a real committed 1200x630 PNG and all
  meta canonical/og:url point at vintage-map.vercel.app. The live 404 on
  /og-image.png and the stale og-image.svg reference in live HTML are purely
  the pending-redeploy mismatch noted below, HEAD is already correct, so no
  canonical/host/image change was needed.

## The evangelist

A wine-curious data nerd who lives in r/wine and r/dataisbeautiful, the kind of
person who already owns a CellarTracker account and screenshots vintage charts.
Today they use the Wine Spectator vintage chart PDF, the Berry Bros vintage
chart, and Decanter guides, all of which are dense tables. VintageMap is the
visual, interactive version of those charts: pick a year that matters (birth
year, wedding year), see a color-coded world map plus a harvest report and a
specific recommendation. They screenshot the map of their birth year vintage
and post it with "apparently 1989 Bordeaux was rough, explains a lot." They
bounce in 5 seconds if the very first interaction throws "Failed to fetch
regions: Not Found", which is exactly what the live URL does today because the
backend is not deployed. A dead first click is the single biggest threat to
sharing.

## Ground truth (repo HEAD plus live check)

Verified against repo HEAD and a live check on 2026-05-30.

- Works end to end: locally yes (Flask on 5050 plus Vite). Live: NO. The
  frontend serves 200 at https://vintage-map.vercel.app but every API path
  returns 404 (confirmed `GET /api/regions/2016` returns 404). The app is
  non-functional live. This is unchanged from the prior pass.
- Data is REAL and honest. `backend/data/vintage/vintage_data.json` is curated
  reference scores (20 regions: Bordeaux, Burgundy, Champagne, Rhone, Piedmont,
  Tuscany, Rioja, Napa, Mosel, Douro, Mendoza, Stellenbosch, Marlborough, and
  more). Metadata cites Berry Bros and Rudd, Jeb Dunnuck, Wine Spectator
  consensus, and manual curation. The footer says data is "sourced from public
  reviews and expert consensus. Boundaries are approximate." No fabricated
  pseudo-random scores, no example.com links, no false "live" or "real-time"
  claims. The `last_updated: 2026-02-17` field is a build-time constant in
  `build_vintage_data.py`, not a false "updated daily" promise. Clean.
- No invented claims about real people or companies beyond citing the named
  publications as inspiration, which is accurate framing.

### DEPLOY MISMATCH (flag, do not re-fix)

The honest-error fix from the prior pass is committed in HEAD
(`frontend/src/api/client.ts` returns a human-readable backend-unavailable
message), but the LIVE bundle (`assets/index-DFEtIXxT.js`) does NOT contain
that string. Live is serving the old pre-fix build. A redeploy of the frontend
is needed just to ship the already-committed honesty fix.

## Prioritized plan

### #1 highest leverage (bigger bet, needs deploy, owner: Michael)

Deploy the backend so the app actually works live. The repo already has a
`Dockerfile` (2-stage Node then Python plus gunicorn) and `railway.json`. Deploy
to Railway so Flask serves both the API and the built static frontend at one
URL, then point the Vercel frontend's `VITE_API_URL` at it (or just use the
Railway URL as the canonical app). This is the only path to a working live
product and the only way the evangelist ever gets to screenshot a map. Effort M.
Deploy required. NOT done in this pass per the no-deploy guardrail.

### Quick wins

1. Actionable error recovery (DONE this pass). When the backend is unreachable,
   the error banner now explains VintageMap is open source and links to the
   GitHub repo setup instructions, so a technical evangelist can run it locally
   instead of bouncing. Files: `frontend/src/App.tsx`, `frontend/src/App.css`.
   Effort S. No deploy needed to be correct in repo, but only visible live after
   the pending redeploy.
2. Replace the boilerplate `frontend/README.md` (still the Vite template) with a
   real one-screen quickstart matching root `CLAUDE.md`. Helps the self-hosting
   evangelist. Effort S. No deploy needed. DONE wave 2.
3. Commit the uncommitted `vercel.json` and `.gitignore` change so the repo
   state is clean and reproducible. Effort S. No deploy needed. DONE prior pass.

### Bigger bets

4. Shareable per-vintage URLs already exist (`?year=&occasion=`), but add
   dynamic OG images per year so a shared "1989 Bordeaux" link previews that
   year's map or score. This is the screenshot-to-share loop. Files: an OG image
   route plus `index.html` meta wiring. Effort M to L. Deploy needed.
5. Birth-year framing on the landing hero ("What was your year like?") plus a
   prominent birth-year prompt. This is the proven viral hook for vintage tools.
   Files: `frontend/src/App.tsx` hero copy and `DateInput`. Effort S to M.
   Deploy needed to verify.
6. Expand from 20 regions toward fuller coverage (more Italian, Spanish, and New
   World regions) since region breadth is what makes the map feel authoritative
   to the r/wine crowd. Files: `backend/data/vintage/build_vintage_data.py` and
   the GeoJSON. Keep sourcing honest. Effort M. No frontend deploy, backend
   redeploy needed.
7. Add a tiny "how scores work" tooltip near the 100-point scale note so first
   timers trust the numbers. Files: `frontend/src/App.tsx`. Effort S. Deploy to
   verify. DONE wave 2.
