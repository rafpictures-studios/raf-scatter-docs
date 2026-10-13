# RAF Scatter Docs

Documentation site for RAF Scatter — Astro + Starlight, static output, deploys to Vercel.

## Run locally

```bash
npm install
npm run build      # builds dist/ and the search index
npm run preview    # http://localhost:4321 (search only works on a build, not in `npm run dev`)
```

`npm run dev` gives live reload while editing, without search.

## Where things are

| What | Where |
|---|---|
| Page content (English) | `src/content/docs/**/*.mdx` |
| Sidebar order (site map B1) | `astro.config.mjs` → `sidebar` |
| Version, Blender support, download link, release date | `src/data/product.ts` |
| Screenshot checklist (B2) | `src/data/screenshots.ts` |
| Colours, fonts | `src/styles/tokens.css`, `src/styles/custom.css` |
| Layout overrides (sidebar, header, theme toggle…) | `src/components/overrides/` |

## Screenshots

Drop files into `reference/screenshots/`, named after the keys in `src/data/screenshots.ts`
(e.g. `npanel-overview.png`, `painting-session.mp4`). Supported: png, jpg, webp, avif, gif, mp4, webm.
Rebuild and the placeholder is replaced automatically.

## Still placeholders

- `product.downloadUrl` — Download button shows "link coming soon".
- `product.releaseDate` — Changelog shows "to be announced".
- Add brush icon — tile shows "icon to come".
- Biome Packs icon — uses Phosphor's `package` glyph until there is an add-on icon for packs.

## Design rules

The look follows `reference/DESIGN_REFERENCE.md`, checked against the design-taste-frontend skill:
no em-dashes in visible text, sentence-case labels (no tracked uppercase), one accent (brand violet),
one radius system (12px containers, 8px controls), Phosphor icons only, motion only on the home hero.
Type is Geist + Geist Mono. Notes (`:::note`, `:::caution`…) render as quiet run-in paragraphs on a grey
surface: no icon, no side stripe; only caution/danger titles get colour.
- `site` in `astro.config.mjs` — set to the live URL (enables sitemap).
