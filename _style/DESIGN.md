# 30A Digital Marketing Design System

Version 1, December 12, 2026. The visual companion to `30a-style-guide.md` (which covers words). Where a design tool, plugin, component library, or AI suggestion disagrees with this file, this file wins.

Direction: **hotel editorial** ("Direction C" in `assets/css/style.css`). The site should read like a boutique hotel's printed guide or an architecture quarterly, not a software product or a typical agency.

## Tokens

All colours and fonts live in `:root` at the top of `assets/css/style.css`. Change them there, never with new hard-coded values.

| Token | Value | Use |
|---|---|---|
| `--oyster` | #F4F0E7 | Page background |
| `--paper` | #FBF9F4 | Raised surface, a shade lighter than the page |
| `--sand` | #EAE3D3 | Soft panels (fit callouts, meters, tool results) |
| `--ink` | #1D3035 | Text, dark sections, solid buttons |
| `--muted` | #44565A | Secondary text, hover state for ink |
| `--rule` | #CFC3AA | Thin lines and borders |
| `--accent` | #C66D54 | Terracotta. Rules, numerals, small markers. Used sparingly |
| `--accent-deep` | #A8523B | Accent behind white text (5.3:1 contrast) |
| `--accent-soft` | #E9A58F | Accent on ink backgrounds |
| `--display` | DM Serif Display, weight 400 | H1, H2, H3, large numerals |
| `--body` | Jost | Everything else |
| `--gutter` | 40px | Page side padding |

There is no navy or sage in the palette. Do not add colours for a single feature; reuse ink, sand, and accent.

## Typography

- Headings in DM Serif Display at weight 400. Never bold the display face.
- Body in Jost, 17px on reading pages, line-height 1.6–1.75. Measure about 62–70 characters (`.page-body` is 760px).
- Small labels: 11–13px Jost 500. Navigation and button labels may use uppercase with 2.2–3.2px tracking; other small labels use sentence case.
- Numerals in tools and tables: `font-variant-numeric: lining-nums tabular-nums`.
- Headings follow the title-case rules in the style guide.

## Composition

- Editorial, not app-like. Thin `--rule` dividers separate content. Prefer rules and whitespace to boxes.
- Section headings in rich pages carry a 40px accent rule above them (`.rich h2::before`).
- Reading pages stay single-column at 760px. Wider blocks (grids, maps, tables) may break out by 40–60px on desktop, never full-bleed inside a reading page.
- Industry pages choose one of three layout variants through front matter (`variant:`), described below. The copy pattern stays the same in every variant.

### Industry Page Variants

| `variant` | Feel | Used on |
|---|---|---|
| `editorial` | Architecture or hotel publication. H3 headings hang in a left column on desktop. | Luxury real estate, hotels and resorts, wedding venues, wellness and aesthetics, lifestyle brands |
| `ledger` | Market notes. Bold-led lists become a two-column ruled ledger; H3 sections are numbered. | Vacation rentals, golf courses, family entertainment |
| `evidence` | Trust and proof. H3 sections become numbered, ruled rows; bold-led lists become a checklist. | Home services, professional services |

Leave `variant` out to get the default layout. All variants collapse to the default single column below 1000px.

## Shapes and Surfaces

- Corners are square. The only rounded shapes are circles (markers, radio buttons) and the arch motif used in illustrations.
- No gradients, glows, or glassmorphism. A shadow appears only on hover lift (`.path-card`) and on the phone menu.
- Cards, where needed, use a 1px `--rule` border on `--paper` or `--oyster`. No stacked bento grids.
- No badges such as "Most popular" or "Best value", and no countdowns or urgency devices.

## Illustration

- Textured gouache artwork is the foundation: heroes, plan illustrations, industry and market cards. Keep it.
- Diagrams and maps are thin-line SVG (1–1.5px strokes) in ink, rule, and accent, on oyster or sand. They should look drawn, not charted.
- Stylized maps say so in a caption ("Stylized, not to scale").

## Motion

- Slow and restrained: 0.2–0.5s for interface feedback, up to about 1s for entrances on the homepage only.
- Easing: `cubic-bezier(.22, 1, .36, 1)` for entrances, `ease` for small state changes.
- Never delay access to the headline or a button. No custom cursors, video backgrounds, or parallax on reading pages.
- Every animation has a `prefers-reduced-motion: reduce` fallback with no movement.

## Interaction and Accessibility

- Focus ring: 2px solid `--accent`, offset 3px.
- Touch targets at least 44px tall.
- Interactive diagrams and maps are built from real links and buttons, work by keyboard, and repeat their key content as plain text on the page so it stays indexable.
- Hover never carries information that tap and focus do not.

## Tracking

Links and buttons send Google Analytics events through `data-track`, `data-loc`, and `data-label` (see the "Click and section tracking" block in `assets/js/site.js`). Any new call-to-action or tool control gets a `data-track` name. Never remove an existing one.

## Checklist for New Components

1. Uses only the tokens above.
2. Square corners, thin rules, no new shadows or gradients.
3. Works at 375px wide and at 1440px.
4. Keyboard and screen-reader friendly, with reduced-motion support.
5. Adds no new dependency or external script.
6. Keeps URLs, headings, metadata, structured data, and tracking intact.
