# Layout, Shape & Elevation

The layout itself comes from the task. This file covers the spacing, widths, shape, and depth that make any layout feel like Fundwell.

## Widths and page structure
| Page type | Content max-width | Notes |
|---|---|---|
| Focused single-task flows (one form, one decision, a slider) | **800px**, centered | 20px gutters. Use the focused type scale |
| Wide desktop pages (multi-column cards, a content side column, dashboards) | **1328px inner** (1440px including 56px gutters), centered | Use the wide type scale (`typography.md` §2b) |
| Marketing pages | 1440px design width, about 1328px inner | 56–64px gutters, 80–120px section padding |

**Width rules (industry standard):**
- Center the content at its max-width. On very large monitors the extra space goes to equal side margins. This is intentional, because it keeps line lengths and card widths readable.
- **The top bar runs wider than the content** (about 1680px max with 64px padding, or full-bleed) so the logo and utility links sit near the screen edges. Never constrain the top bar to the content width.
- Pick the width to match the content's job. Don't center a wide multi-column page in a narrow 1120px box, and don't stretch a single form across 1328px.
- Collapse gutters to 24px below about 900px.

- **Top bar:** white, `1px #E6E6E6` bottom border, logo 22px tall on the left, actions on the right.
- **Page header:** H1, then a subheader `margin-top: 10–12px`, then 26–44px before content. Keep the H1's default margins. Make the vertical rhythm even, with equal space above and below any section.
- **Footer:** quiet, 12.5–13px muted, centered or bordered.
- Lay out sibling groups with **flex/grid + `gap`**. Rows of metrics or chips should fill the full width evenly (equal columns or `space-between`) so there's no dead space on one side.
- Layouts should reflow at narrow widths. Use `minmax(0,1fr)` tracks and wrapping rows.

## Spacing scale
4 / 6 / 8 / 12 / 14 / 16 / 18 / 20 / 22 / 24 / 26 / 28 / 32 / 40 / 44 / 56 / 64 / 80 / 120.
- Card padding: 18–28px. Inner panel padding: 24–32px.
- Stacked cards: 14–24px apart.
- Label to value: 6–7px.
- Generous whitespace is part of the brand. When a screen feels cramped, increase height and padding before you shrink type.

## Corner radii
| Element | Radius |
|---|---|
| **All buttons** | **40px (full pill)** |
| Cards, callouts, banners, inputs, textareas | **8px** |
| Inner panels, icon chips, dropzones, modals | **12px** |
| Feature badges (large square chips) | 14px |
| Segmented toggles | 7px |
| Dense admin inputs, checkboxes | 4px |
| Corner tag | `0 0 12px 0` (flush top-left) |
| Radios, avatars, icon circles, switches | 50% / pill |

Similar elements share a radius on every screen.

## Borders
- Card: `1px solid rgba(0,0,0,0.06)`. Divider / neutral: `1px solid #E6E6E6`. Strong neutral: `#D0D0D0` (dividers, unchecked controls). **Never use it as a button outline.** Secondary buttons use a `1.5px #001428` outline.
- Dividers inside cards can run full-bleed with negative margins.
- Never use dotted or dashed borders, except for a file dropzone (`1.5px dashed #B5C9FB`).

## Elevation
| Use | Shadow |
|---|---|
| Card (rest) | `0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)` |
| Card (hover) | `0 6px 24px rgba(0,20,40,0.10)` + `translateY(-2px)` |
| Small chips / white icon circles | `0 1px 3px rgba(0,20,40,0.10)` |
| Floating tooltip / popover | `0 8px 24px rgba(0,20,40,0.16)` |
| Modal | card shadow + `rgba(0,20,40,0.45)` backdrop |
| Marketing hero glass tile | `0 4px 10px rgba(0,0,0,.10), 0 18px 18px rgba(0,0,0,.09), 0 39px 23px rgba(0,0,0,.05), 0 70px 28px rgba(0,0,0,.01)` |

Shadows are soft and neutral. Never use colored glows or heavy drop shadows.
