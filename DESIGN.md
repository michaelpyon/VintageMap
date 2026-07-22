# DESIGN.md, VintageMap (source of truth for the AAA relaunch build)

## AAA relaunch implementation note, 2026-07-22

The production dependency decision is resolved. The frontend now prefers the
existing Flask endpoints and falls back to 54 API-compatible static year
snapshots generated from the same curated data and recommendation logic. The
stable Vercel deploy is therefore functional without a separate Railway host.
The Flask app, Dockerfile, and Railway config stay in the repo for local or
future hosted-API use.

Preserve the core concept and name: VintageMap, enter a meaningful year (1970 to 2023), see a world map of wine-region vintage quality, get a specific recommendation. React 19 + Vite frontend in `frontend/`, Flask API in `backend/` (Dockerfile + railway.json exist). Do not re-architect; polish and complete.

## Layout / IA intent

Single-page editorial scroll, 1 job per band:

1. **Hero**: the year question plus input. Nothing above it competes
2. **The map** (appears or scrolls into view after submit): full-bleed Leaflet map with the wine-quality ramp, year set huge in Newsreader beside or over it
3. **Harvest report + recommendation card**: the quotable verdict, region ranking, and the 1 specific bottle-style recommendation, with Save and Share actions
4. **Featured regions / suggested vintages**: the existing browse rows, demoted below the fold as secondary entry points
5. **How scores work + sources footer**: keep the existing honesty explainer (Berry Bros & Rudd, Jeb Dunnuck, Wine Spectator consensus, manual curation) visible, not buried

Mobile first: 1 column, map at least 60vh, sticky year input on scroll is acceptable; test everything at 390px width.

## Hero / landing concept

**Birth-year framing, the proven hook (carried forward from V2 bets): "What was your year like?"**

- Newsreader display headline: "What was your year like?" with subline "Enter a birth year, a wedding year, any year that matters. See the wine world's verdict."
- 1 oversized year input (numeric, 4 digits) plus a garnet "Show my year" button and a "Surprise me" secondary (already exists, keep it)
- Occasion chips under the input: Birthday, Anniversary, Just curious (feeds the existing `?occasion=` param)
- Background: subtle aged-paper texture or a desaturated hint of the map, never a stock photo of wine glasses

## Key screens / states list

1. Landing hero (pre-submit)
2. Year result view: map + harvest report + recommendation card (the core screen)
3. Region hover / tap tooltip on the map (score, style, 1-line note)
4. Saved vintages drawer or section (localStorage favorites, already built)
5. Shared-link landing (`?year=1991&occasion=birthday` deep link renders the result directly, above the fold)
6. Error / backend-unavailable state
7. 404 or invalid year (outside 1970 to 2023) inline validation

## Empty / loading / error state intent

- **Empty (pre-submit)**: the hero IS the empty state; suggested vintages row gives 1-tap examples so nobody faces a blank map
- **Loading**: skeleton map wash plus a rotating 1-line vintage fact ("Pouring 1991..." style, 1 line, no spinner-only screens); target under 1s perceived
- **Error**: keep the shipped honest copy pattern: plain-language "the vintage data service is unreachable", a retry button, and the GitHub run-it-yourself link. Never show raw fetch errors. Invalid year: inline message under the input, input keeps focus
- **Partial data**: if a region lacks a score for that year, render it in neutral cork tan with "no rating published", never fake a number

## Metadata / OG intent (X-readiness is mandatory)

- Keep the committed static 1200x630 PNG og-image as the guaranteed baseline; HEAD already has correct og:url, canonical, twitter:card summary_large_image, @michaelpyon. Verify the PNG actually ships in the deployed bundle (live was serving a stale og-image.svg reference)
- Title stays concrete: "VintageMap: Find Wine From Your Special Year"
- **Bigger bet (carried forward)**: dynamic OG image per shared year so "?year=1991" previews the 1991 map or verdict. Blocked on adding a Vercel serverless function (or serving OG from the Flask/Railway host) to an otherwise static Vite app. If not built this pass, the static card must still be handsome enough to share; do not ship a half-working dynamic OG
- Shared links must render the result server-agnostically: the frontend reads `?year=` on load and auto-submits (verify this path works and scrolls correctly)

## Data honesty (mandatory disclosure check)

- The data claim is TRUE in substance: `backend/data/vintage/vintage_data.json` is real curated reference scores for 20 regions, sourced from published vintage charts and critic consensus (Berry Bros & Rudd, Jeb Dunnuck, Wine Spectator) plus manual curation. No fabricated scores, no fake "live" claims. Keep the "How scores work" explainer and the "sourced from public reviews and expert consensus; boundaries are approximate" footer exactly this honest
- **The former live-product blocker is fixed in the relaunch build**: `/api` may still return 404 on the static Vercel host, but the client now loads the matching bundled year snapshot. The core loop no longer depends on Railway or another API host.
- Also note: repo HEAD is ~5 commits ahead of the live Vercel build (honest-error copy, share polish, OG PNG); a frontend redeploy is required just to publish already-committed fixes. Deploys are Michael's call, not this agent's
- Disclose the data snapshot vintage: scores were last curated 2026-02-17 (build-time constant). A small "scores curated Feb 2026" line in the footer keeps the r/wine crowd's trust

## The screenshot-worthy moment to engineer

**The year verdict frame.** After submit, compose 1 self-contained visual block: the color-bloomed world map, the year in giant Newsreader numerals (e.g. 1991), and a single-line quotable verdict ("1991: frost wrecked Bordeaux, Napa quietly hit 92"). It must fit in 1 phone screenshot with the VintageMap wordmark and URL subtly in-frame, so every group-chat and X share is self-attributing. Add a "Copy link" and native share that carries `?year=`; the dynamic OG bet makes the pasted link match the screenshot. Engineer the map color-bloom animation (400 to 600ms stagger) to be GIF-able.
