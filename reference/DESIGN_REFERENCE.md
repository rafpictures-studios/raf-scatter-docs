# Design reference: RAF Scatter docs

Two parts:

- **Part 1, Current design (source of truth).** What the site uses now. Follow this when building or changing pages.
- **Part 2, Original study.** Notes from "Systematic" (systematic.framer.website), studied on 2026-10-12. Inspiration only, kept for history. Where Part 2 disagrees with Part 1, Part 1 wins.

Systematic is a paid Framer template: never copy its text, images, logo or exact layout.

Part 1 was revised on 2026-10-13 against the **design-taste-frontend** skill (anti-"AI look" rules). Those rules still apply to every new page.

---

# PART 1: Current design

## 1.1 Design read

Docs site with a landing-style home, for Blender artists. Calm, monochrome "design-system docs" language. Native CSS on Astro Starlight, with brand colours taken from the add-on icons.

| Dial | Value | Meaning |
|---|---|---|
| Design variance | 5 | Mostly ordered; asymmetry only where it helps (home bento) |
| Motion intensity | 3 | Hover feedback everywhere, entrance motion on the home hero only |
| Visual density | 4 | Airy docs, short task-first pages |

## 1.2 Colour tokens

Defined in `src/styles/tokens.css`. No pure `#000` or `#fff`: off-black and off-white keep depth. One palette of neutral greys (no warm/cool mixing).

| Role | Dark (default) | Light |
|---|---|---|
| Page background | `#111111` | `#fcfcfb` |
| Surface (sidebar, cards, notes) | `#191919` | `#f2f2f1` |
| Hover | `#262626` | `#e8e8e7` |
| Hairline | `#2a2a2a` | `#e4e4e3` |
| Strong line | `#3d3d3d` | `#cdcdcc` |
| Heading text | `#f2f2f2` | `#141414` |
| Body text | `#bdbdbd` | `#3b3b3b` |
| Secondary text | `#8a8a8a` | `#6b6b6b` |
| Muted text | `#666666` | `#8f8f8f` |
| Image well (screenshots, icon tiles) | `#0a0a0a` | `#0f0f0f` (stays dark in both themes) |

**One accent, used everywhere the same way:** the violet of `procedural.png`, desaturated so it sits with the greys.

| | Dark | Light |
|---|---|---|
| Accent | `#a48be0` | `#6f49bb` (deep violet of `texture_mask.png`) |
| Accent text (links, active nav, "Free") | `#bba8eb` | `#5b36a6` |

**Links and the current page carry no colour.** In the sidebar and "On this page", the current item is set apart by weight only (bold, full-strength text). Links in content are semibold, in heading colour, with a grey underline that darkens on hover. The accent is kept only for small tags (e.g. "Procedural only") and the violet wash in the Procedural bento cell. The brand green of `manual.png` appears only inside the icons themselves and as a faint wash behind the Paint Mode bento cell.

**Background:** a subtle dot grid (1 px dots every 36 px, fixed to the window). Dot colour `#ffffff1c` on dark, `#1414141c` on light.

No status colours: warnings are set apart by an outline, not by yellow or red.

## 1.3 Typography

- **Geist** (variable) for everything, **Geist Mono** for code, paths and file names. Both are self-hosted via `@fontsource-variable/*`, not Google Fonts.
- Emphasis inside a heading uses bold or italic of the same family. Never mix in a serif.

| Use | Size | Weight | Letter spacing |
|---|---|---|---|
| Home headline | clamp 40-64 px, max 2 lines on desktop | 600 | -0.04em |
| Page title (H1) | 36-48 px | 600 | -0.035em |
| Lead paragraph | 19-21 px | 400, secondary colour | -0.01em |
| Section H2 | 24 px | 600 | -0.02em |
| H3 | 18 px | 600 | -0.01em |
| Body | 15 px / 1.7, max ~68ch per line | 400 | normal |
| Sidebar top-level items | 17 px | 500 | normal |
| Sidebar sub-items, buttons | 14 px | 500-600 | normal |

**Labels are sentence case.** No small uppercase, wide-tracked micro-labels ("eyebrows") anywhere. The home hero is allowed one small eyebrow line, in sentence case.

## 1.4 Shape

One radius system, applied everywhere:

- **12 px** for containers: cards, image wells, tables, notes, code blocks.
- **8 px** for controls: buttons, search field, nav items, step numbers.
- **4-6 px** for small inline things: keycaps, inline code, tags.
- Nothing is pill-shaped.

## 1.5 Layout

- **Desktop:** floating sidebar card (300 px wide, inset 8 px from the window edge). Logo tile + "RAF Scatter" on top, then the B1 navigation, and at the bottom the **Search** field with the theme toggle beside it. There is no top bar.
- **Content column:** every page starts at the same left edge: sidebar + 5 rem gap (10 rem from 72 rem wide). Docs pages are 42 rem (672 px) wide; the home page is 56 rem (no table of contents there). From 72 rem wide, the "On this page" list (15 rem) sits directly right of the content.
- **Mobile:** the sidebar becomes a top bar card (logo + name, search icon, theme toggle, "Menu" button). The menu opens as a card below it.
- **Home:** hero â†’ four-cell bento â†’ key features in two grouped columns â†’ closing call to action. Each section uses a different layout family.
- **Docs pages:** title, lead paragraph, then content. Sections are separated by space, not by a rule above every heading.

## 1.6 Components

| Component | Rule |
|---|---|
| **Home hero** | Headline, one subtext line (max 20 words), two buttons (Download primary, Quick Start secondary), then the hero media. No eyebrow, no version label, no meta strip under the buttons. |
| **Home bento** | Paint Mode spans two rows. Procedural Mode and Path Mode (Pro) stack beside it. Biome Packs spans both columns below. Each cell shows real add-on icons in a dark well. |
| **Buttons** | Primary = solid heading-colour fill with background-colour text. Secondary = surface fill + 1 px strong line. Press state moves 1 px down. Labels stay on one line. |
| **Notes** (`:::note`, `:::tip`, `:::caution`, `:::danger`) | A quiet paragraph on the surface colour. No icon, no side stripe, no tinted background. The title is set run-in as the bold opening sentence (a period is added automatically, so write titles without one). Fully monochrome: note/tip sit on the grey surface; caution/danger are transparent with a 1 px strong-line outline instead of a colour. |
| **Tags** (e.g. "Procedural only") | Small, sentence case, accent-tinted, 6 px radius. |
| **Tables** | Surface-coloured header row, one hairline between body rows, 12 px outer radius. |
| **Icon tiles** (masks, brushes) | Dark image well with the add-on icon centred, title and a plain-text note underneath. |
| **Screenshots** | Dark image well. Until the real file exists: a quiet placeholder with the B2 description and the expected file name, set in the bottom-left corner. |
| **Compare slider** (before / after) | Two renders stacked in a dark well; a 2 px off-white divider with a round grip (Phosphor `arrows-left-right`) follows the mouse, drags on touch, and works with arrow keys. Labels sit under the image, never on it. Used for Edge Falloff. |
| **Screenshots, small UI captures** | Captures narrower than 1200 px are shown at their own size, centred in the dark well with padding, never stretched. The painting session is one looping MP4 made from the author's GIFs. |
| **Footer** | Under the prev / next links on every page: a hairline, then one quiet line: "© {year} Rizki Alfajri" on the left (year set at build), Instagram, YouTube and GitHub (source code, WEBSITE_GUIDE §B3) as plain grey links on the right (URLs in `src/data/product.ts`). |
| **Icons** | Add-on icons from `reference/icons/` for product concepts. Interface glyphs (sun, moon, arrow, package) come from **Phosphor** only. No hand-drawn SVG icons. |

## 1.7 Motion

- **Page navigation** (cross-document View Transitions): the content area fades out (200 ms), then the new content fades in (360 ms, starting at 140 ms), both ease-in-out `cubic-bezier(0.45, 0, 0.55, 1)`. Background, sidebar card and header stay still. Browsers without support navigate normally.
- The home hero enters in sequence: headline, text, buttons, media (fade + 10 px rise, 80 ms stagger). This sets the reading order.
- Docs page content has no extra entrance animation beyond the page cross-fade.
- Hover feedback is quick (150 ms, `cubic-bezier(0.16, 1, 0.3, 1)`): nav items get a hover background and a 2 px nudge; bento icons lift slightly.
- Everything is turned off under `prefers-reduced-motion`.

## 1.8 Writing on the page (visible text)

- **No em dashes (â€”) or en dashes (â€“).** Use a period, comma, colon or parentheses. Ranges use a hyphen (64-256 px).
- The middle dot (Â·) at most once per line.
- No section numbering ("01 / 02"), no version stamps outside the changelog, no decorative status dots.
- Plain, concrete words. UI names in bold exactly as in Blender (WEBSITE_GUIDE Â§B3).

---

# PART 2: Original study of "Systematic" (inspiration only)

Studied on 2026-10-12 in the browser (desktop 1440Ã—900 and mobile 375Ã—812, dark and light theme). Values were read from the live CSS. Items marked *(superseded)* were changed in Part 1.

## 2.1 Overall character
- Minimal, monochrome "design-system documentation" look. Almost no colour; hierarchy comes from greys, size and weight.
- Dark theme by default (follows the OS), with a sun/moon toggle for light.
- Lots of empty space, large tight headlines, small calm body text.
- Content in rounded dark cards with 1 px hairline borders; illustrations are simple white line icons on black.

## 2.2 Colour tokens (as found)

| Role | Dark | Light |
|---|---|---|
| Page background | `#111111` | `#ffffff` |
| Sidebar / card surface | `#1a1a1a` | `#f3f3f3` |
| Hover / pill / hairline border | `#2e2e2e` | `#e7e7e7` |
| Strong border | `#404040` | `#cfcfcf` |
| Primary text | `#ffffff` | `#111111` |
| Secondary text (nav, captions) | `#8a8a8a` | `#707070` |
| Muted text | `#636363` / `#545454` | `#a0a0a0` / `#b8b8b8` |
| Image / illustration well | `#000000` | `#000000` |

Accent / status palette: info `#2245ae` / `#4d77f6`, success `#13542f` / `#6fcf97`, warning `#5e4e14` / `#e7ca62`, error `#662525` / `#eb5757` (tints at ~5 % alpha).

*(superseded: pure black and white replaced by off-black/off-white; see 1.2)*

## 2.3 Typography (as found)
- Inter Display for headings, nav and lead text; Inter for body, buttons and small UI. *(superseded: Geist, see 1.3)*
- Scale: hero H1 64/70 px 600 âˆ’0.04em; section H2 32 px 500; page title ~48 px 600; lead 24 px 500; sidebar nav 18 px 500; body 14/24 px; buttons 13 px 600; badges ~10-11 px UPPERCASE with wide tracking. *(superseded: uppercase badges removed, see 1.3)*

## 2.4 Layout (as found)
- **Desktop:** fixed left sidebar (~300 px, inset ~8 px, radius ~10 px). Top: logo tile + product name. Middle: primary nav. Bottom: secondary links, then a Search field and a theme toggle side by side. *(kept)*
- Content column centred, max width ~540 px. *(changed: 672 px, for tables)*
- **Home:** small pill badge â†’ two-line hero H1 â†’ lead â†’ 3-column card strip â†’ article cards with UPPERCASE badges â†’ bordered CTA box. *(superseded: see 1.5 and 1.6)*
- **Section page:** big title left, lead right, then a grid of tiles: black image well with a centred white line icon, caption under it. *(kept as icon tiles)*
- **Article page:** "â† Go back" button, H1, lead, large black hero image well, body text, H2 sections.
- **Mobile:** sidebar becomes a top bar card with a two-line hamburger and "MENU" label. *(kept, label now sentence case)*

## 2.5 Components (as found)
- Cards: `#000` or `#1a1a1a`, 1 px `#2e2e2e` border (as `box-shadow: 0 0 0 1px`), radius 8-10 px.
- Buttons: dark pill, 1 px border, radius 8 px, 13 px semibold; floating "Get template" button with layered shadow and inner glow.
- Pills / badges: radius 40 px, uppercase small text. *(superseded)*
- Nav: grey by default; hover = rounded background + small right shift; active = white with a `â€º` chevron. *(kept; active uses the accent)*

## 2.6 Motion (as found)
- Page load: headline lines fade in with a blur/rise, staggered. *(changed: blur dropped, home hero only)*
- Hover: quick colour transitions (~100 ms); nav background fades in with a small nudge.
- Theme switch is instant; no parallax or scroll-jacking.
