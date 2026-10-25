# RAF Scatter Docs — project rules

Documentation website for **RAF Scatter**, a free Blender add-on by Rizki Alfajri (RAF Pictures).

## Source of truth
- `reference/WEBSITE_GUIDE.md` is the only source for product facts. Part A = page content, Part B = site map (B1), screenshots to capture (B2), facts that must stay exact (B3), tone (B4).
- Never invent features, settings, shortcuts or version support that are not in the guide. If something is missing, ask.
- Never explain how the add-on works inside (WEBSITE_GUIDE §B3b): describe only what the user sees and does; state restrictions as plain facts.
- When the author says the guide was updated, re-read it and sync every affected page.

## Design
- `reference/DESIGN_REFERENCE.md` — look & feel to follow. **Part 1 (current design)** is the source of truth: colour tokens, Geist / Geist Mono type scale, radius system, sidebar layout, notes style, motion, on-page writing rules. Part 2 is the original study of https://systematic.framer.website/ (inspiration only: never copy its text, images, logo or exact layout; paid template).
- Apply the design-taste-frontend rules to new UI: no em/en dashes in visible text, sentence-case labels, one accent, Phosphor icons only, no hand-drawn SVG icons.

## Assets
- `reference/icons/` — add-on icons (`raf_scatter_logo.png`, brush_*, *_mask, procedural, manual = Paint Mode, seed).
- `reference/screenshots/` — author screenshots/GIFs, named after the B2 list. Until a file exists, use a clearly labelled placeholder.

## Site
- Static docs site, English, light/dark mode, built-in search, mobile friendly.
- Deploy target: Vercel.
- Short, task-first pages; UI names in bold exactly as in Blender (see B3).

## Working style
- The author writes in Indonesian; reply in Indonesian, write site content in English.
- Propose structure/framework changes before large rewrites.
