# Design system

Executive Dark meets Swiss editorial. Monochrome, typographic, built on a 12-column grid. Photography and type do the work; there is no decoration.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#101114` | Page background |
| `--bg-2` | `#17191D` | Reserved for rare raised surfaces (currently unused) |
| `--text` | `#F4F4F5` | Headlines, primary text, primary button |
| `--text-2` | `#A1A1AA` | Body copy, statement line |
| `--muted` | `#858994` | Metadata, labels |
| `--line` | `#2C2E34` | Hairline separators, borders |
| `--accent` | `#A5B4FC` | Only for focus rings, link hover and the short rule before the positioning line |

The page is about 95 % monochrome. The portrait is black and white.

## Type

| Role | Family | Size (desktop) | Weight / tracking |
|---|---|---|---|
| Hero name | Geist | 52–104 px (7.4 vw) | 600 / −0.045 em |
| Statement | Geist | 30–52 px | 400 / −0.03 em, `--text-2` |
| Section headline | Geist | 36–56 px | 500 / −0.035 em |
| Subheading | Geist | 22–26 px (feature roles up to 36 px) | 500 / −0.02 em |
| Body | Inter | 16–19 px | 400, line-height 1.55–1.65 |
| Metadata | Geist Mono | 12–13 px | 400 / +0.04 em, sentence case |

Fonts load from Google Fonts with system fallbacks.

## Layout

- Max content width 1280 px. Outer margins `clamp(24px, 6.2vw, 96px)`.
- 12 columns, 24 px gutter.
- Section pattern: hairline on top, then a mono index and label in columns 1–4 and the headline in columns 5–12. Content keeps that split: labels on the left, substance on the right.
- Section spacing `clamp(88px, 10vw, 136px)`. Spacing scale 8 / 16 / 24 / 40 / 64 / 96 / 128.
- Corner radius 4 px, used on buttons only.
- Hero: copy in columns 1–7, bottom-aligned; the portrait is cut out, anchored bottom-right and fades into the background.

## Principles

1. One focal point per screen. The hero is name plus portrait; nothing competes with them.
2. Rows, not cards. Content sits on hairlines, never in boxes.
3. Recent leadership gets space; older roles get one line.
4. Numbers only if they are verified, and never hours.
5. Motion: one fade on load in the hero, switched off for reduced motion.

## Breakpoints

- ≤ 1100 px: navigation reduces to the CV button; sections stack label above content.
- ≤ 700 px: the portrait moves above the name; everything is one column.
- Print: a separate two-page A4 layout (`cv-print.html` → `cv.pdf`).

## Files

- `assets/profile.js` holds all content (structured data). Both pages and the PDF render from it.
- `assets/render.js` renders the sections.
- `assets/site.css` holds the tokens and layout.
