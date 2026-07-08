# BRAND.md, VintageMap

## Positioning line (in Dana's language)

**"Put in a year that matters. See what the wine world was doing."**

Secondary: "The vintage chart, if a cartographer who loves you made it." VintageMap is the visual, human-readable version of the Wine Spectator and Berry Bros vintage tables: 1 year in, 1 living map plus 1 specific bottle-worthy verdict out.

## Palette direction

Warm editorial wine-cellar light, not a SaaS dashboard.

- **Ground**: aged-paper cream and warm off-white (think unbleached label stock), never pure #fff, never dark-mode-by-default
- **Ink**: near-black espresso brown for text, not #000
- **Hero accent**: deep burgundy / garnet (the wine itself), used sparingly for CTAs and the active year
- **Map quality ramp**: a single perceptual ramp from pale straw (weak vintage) through amber to deep garnet (legendary vintage); the map IS the brand image, so the ramp must read as wine, not as a heatmap of server load
- **Support**: muted olive and cork tan for secondary UI; 1 cool slate only for links or info, never as a surface

## Type system

Keep the existing pairing; it is already correct and distinctive.

- **Display / editorial**: Newsreader (optical sizing on), high-contrast serif for the hero, year numerals, and harvest-report headlines. Year numerals are the largest thing on any screen; treat "1991" like a magazine cover date
- **UI / body**: Work Sans 300 to 600 for controls, labels, captions
- **Numeric flourish**: scores set in Newsreader italic or tabular figures; never a monospace "terminal" look

## Spacing and motion personality

- Generous editorial whitespace; content column maxes around 68 to 72ch, map bleeds wider
- 8px base grid; cards breathe, never dense dashboards
- Motion: **slow pour, not snap**. Map regions fade and saturate in over 400 to 600ms with slight stagger, like wine filling a glass. Card entrances: 1 gentle rise plus fade, ease-out. No bounces, no confetti, no parallax
- Micro-interactions: region hover deepens the color and lifts a tooltip in under 150ms; the year input caret and submit are instant. Slowness is for reveals only, never for input response

## Voice and tone rules

1. Warm authority, zero snobbery. Write like Wine Folly, cite like Berry Bros
2. Every verdict is specific: name the region, the weather, the number. "1991 Napa: 92, quiet and structured" beats "a great year for wine"
3. Second person, occasion-first: "your year", "the year they were married"
4. Honest about sources and limits, in plain sight: scores come from published vintage charts and critic consensus, boundaries are approximate. Never imply we tasted anything
5. Wit allowed in verdicts (Dana quotes them), never in errors. Errors are plain, human, and actionable
6. No French jargon without a 5-word gloss. No exclamation points in UI chrome

## 3 taste references to measure against

1. **The Pudding**: editorial restraint, scroll pacing, typography-led data storytelling
2. **Wine Folly**: friendly visual authority on this exact subject matter; color that feels like wine education, not analytics
3. **Flighty**: obsessive niche data craft; the standard for "1 number in, rich beautiful detail out"

## 3 anti-references (never look like this)

1. **Generic AI-template slop**: purple-to-blue gradient hero, glassmorphism cards, emoji bullet features, "Unleash the power of vintages" copy. Instant Dana bounce
2. **Vivino / wine e-commerce clutter**: star ratings everywhere, price badges, "people also bought". VintageMap is a story tool, not a store
3. **BI dashboard aesthetic** (Grafana / Tableau defaults): cool grays, jet colormap choropleths, KPI tiles. If the map ramp could pass for CPU temperature, it is wrong
