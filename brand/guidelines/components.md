# Core Components

These are the brand-level building blocks for **any** Fundwell product or page: dashboards, account and settings pages, onboarding, tables, reports, modals, marketing sections, and internal tools. They work in any layout. The values are the same ones approved during design review. If a screen needs something that isn't listed, build it from the same tokens and keep it quiet.

The task decides the layout. These components decide how its parts look.

## How to use this file

These are Fundwell's established component styles. Use them whenever a design includes one of these parts. This file doesn't limit what you can design: build whatever layouts and patterns the product needs, and use your design judgment for anything not covered here, keeping it consistent with the brand's colors, type, radii, and interaction styles.

## Surfaces

**Card**: the default container.
- White, `1px solid rgba(0,0,0,0.06)`, **8px** radius, shadow `0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)`.
- Padding: 18–28px depending on density.
- When the whole card is clickable, add the `fw-card` hover (2px lift + deeper shadow). Static cards don't lift.

**Inner panel**: groups related content inside a card.
- Morning Drive @ 8% (`rgba(127,161,248,0.08)`), **12px** radius, optional `1px #E6E6E6` border, padding 24–32px.
- Use it to set apart a sub-area (filters, a summary block, a settings group). Never fill the entire card with it.

**Sunlit callout**: notices, reassurance, and tips.
- `#F8F4F0`, **8px** radius, padding `16px 20px`. Optional 20px sparkle icon (`assets/fundwell-sparkle.svg`) at the start.
- Text is IBM Plex 14 / 400, `#012C59`. Write a plain sentence with no bold label prefix.

**Content card (flat)**: lists, footers, dense grids.
- White, `1px #E6E6E6` border, no shadow, 8px radius.

**Section bands** (marketing / long pages): whole sections set on White, Sunlit, or Dark Well. Use flat color blocks and avoid gradients.

## Headings and text
| Element | Spec |
|---|---|
| Page title (H1) | Early Sans 32 / 500, `#001428`, line-height 1.1, letter-spacing -0.03em. Sentence case |
| Section title (H2) | Early Sans 24–26 / 500, `#001428` |
| Card title | Early Sans 22–23 / 500, `#001428` |
| Eyebrow / field label | Early Sans 14–15 / 500, `rgba(0,20,40,0.75)`. Title Case |
| Body | IBM Plex 15–16 / 400, `#001428`, line-height 1.55 |
| Helper / caption | IBM Plex 12.5–13 / 400, `rgba(0,20,40,0.50)` |
| Small heading | Early Sans 17 / 500, `#001428` |
| List row | label Early Sans 15 / 500 label color · value Early Sans 17 / 600 `#001428` |
| Metric / number | Early Sans 600, `#001428`. **Use only these sizes:** 60 (one page hero figure) · 36 (main amount in a card) · 26 (detail metric) · 17 (list row value) |

**Only use sizes from the scale.** If an element doesn't fit a defined size, map it to the nearest role. Don't invent an in-between size (16, 24, 46, 14.5...).

**Wide layouts use the desktop scale.** On multi-column pages wider than about 1000px, step up every role (H1 44, card amount 48, metric 30, card title 26, body 16–17, labels 16). See `typography.md` §2b.

**Label + value pair** (any stat or metric): label on top (eyebrow spec), value 6–7px below (metric spec), with the value left-aligned to its label. Lay a row of pairs out on an even grid so it spans the full width with no dead space.

## Buttons
See `buttons-and-interaction.md`. In short: every button is a full 40px pill with a Title Case label, and you choose the type by role:
- **Primary** (main action): Fundwell Blue, `fw-blue`.
- **Secondary** (cancel, back, neutral): white, **`1.5px solid #001428` Dark Well outline**, `#001428` text, `fw-secondary`. Never a gray outline.
- **Soft** (low-emphasis action): `#EAF0FE` fill with blue text, `fw-soft`.
- **Outlined blue** (expand / show more): `fw-invert`.
- **Text link**: `fw-blue-text`.

Use one primary action per view or section. Put the rest in secondary or soft styles.

## Tabs, filters, segmented controls
- Segmented: 6px gap, `padding 4px 13px`, **7px** radius, 14.5px.
- Selected: Fundwell Blue fill, white text, no hover.
- Unselected: `#EAF0FE` (or white) fill, `rgba(0,20,40,0.72)` text, `1px #E6E6E6` border, `fw-toggle` hover.
- Underline tabs (for page-level navigation): IBM Plex 15 / 500. The active tab is `#001428` with a 2px Fundwell Blue underline. Inactive tabs are `rgba(0,20,40,0.72)` and turn `#001428` on hover.

## Form controls
- **Text input / select:** white, `1px #E6E6E6`, 8px radius (4px in dense admin tables), `padding 12px 14px`, IBM Plex 14–15, `#001428`. Placeholder `rgba(0,20,40,0.50)`. The field label sits above it with the eyebrow spec.
- **Focus:** border `#0043F2` plus a 3px `rgba(0,67,242,0.15)` ring.
- **Error:** border `#C7402E`, plus a message below in 12.5px `#C7402E` with an `alert-circle` icon.
- **Textarea:** same as an input, 4 rows, vertically resizable.
- **Checkbox / radio:** 18–20px. Unchecked: `2px #D0D0D0`. Checked: filled `#0043F2` with a white check (checkbox) or a white dot (radio). Radios are circles. Checkboxes use a 4px radius.
- **Switch:** 38×22 pill track (`#0043F2` on, `#D0D0D0` off) with an 18px white knob and a 150ms slide.
- **Slider:** use the tokens.css range styles (see `patterns/offer-flow.md` for the full spec).
- **File upload:** the dropzone spec in `patterns/offer-flow.md` §10 works for any upload.

## Status and feedback
- **Status chip:** pill (40px radius), 11.5–12px / 600, `padding 5px 12px`. Success: `#24BC8F` text on `#E6F7F1`. Info: `#0043F2` on `#EAF0FE`. Neutral: `rgba(0,20,40,0.72)` on `#F2F2F2`. Error: `#C7402E` on `#FCF2F0`.
- **Category tag (card corner):** pastel fill (`#DEF5EC` / `#DDE7FE` / `#ECE7FB`), `#001428` text, Early Sans 500, 12.5px, ALL CAPS, letter-spacing 1, flush in the top-left corner with a `0 0 12px 0` radius. Use tags for categories, not icons.
- **Banner / alert:** a full-width strip, 8px radius, icon + sentence. Info goes on the Sunlit or Wash background. Success goes on `#E6F7F1` with a green icon. Error goes on `#FCF2F0` with a red icon. Text stays `#001428`.
- **Toast / inline confirmation:** a green check icon + `#24BC8F` 14 / 500 text placed near the action.

## Navigation
- **Top bar:** white, `1px #E6E6E6` bottom border, 18px vertical padding, logo 22px tall on the left (`assets/fundwell-logo-blue.svg`), actions on the right.
- **Footer:** centered or bordered, 12.5–13px muted text, links in `fw-blue-text`.

## Tables
- Wrap tables in a card. The header row is 11–12px / 600, `rgba(0,20,40,0.50)`, letter-spacing 0.3, left-aligned.
- Cells are 13–14px `#001428` with a `1px #E6E6E6` top border and `10px 8px` (or roomier) padding.
- Set numbers in Early Sans and right-align them in numeric columns.
- Row hover (for clickable rows): `#F7F9FE` background. Row actions use icon buttons in `fw-blue-text`.

## Modals and drawers
- White, 8–12px radius, card shadow, a dimmed backdrop of `rgba(0,20,40,0.45)`.
- Title in Early Sans 22 / 500. Body in IBM Plex. Actions bottom-right: primary on the right, secondary to its left.
- Close × is a `fw-blue-text` icon button in the top-right.

## Lists and rows
- Stack rows in a card, separated by `1px #E6E6E6`. Each row has optional icon chip + title (IBM Plex 15 / 500 `#001428`) + meta (13px muted) + a value or action on the right.
- **Icon chip:** 40–64px square, **12px** radius, Morning Drive @ 8% fill (or white with a border), and a Fundwell Blue stroke icon.

## Charts and data viz
- Primary series: Fundwell Blue `#0043F2`. Secondary: Morning Drive `#7FA1F8`. Tertiary: Deep Current `#4369CC`. Positive: Green Velour `#24BC8F`.
- Gridlines are `#E6E6E6`. Axis labels are IBM Plex 12 in `rgba(0,20,40,0.50)`. Values and tooltips are Early Sans 600 in `#001428`.
- No gradients, 3D, or heavy fills. Keep the chart flat and calm.

## Icons
- Lucide-style stroke icons: 2px stroke, round caps and joins, 24px grid. Never filled.
- Brand icons in `assets/`: `fundwell-check.svg` (approval), `fundwell-sparkle.svg` (callouts), `star-circle.svg` (recommended). Render them at their native aspect ratio.
- The Fundwell mark and lender logos represent **identity only**. Never use them as decorative or category icons.
- No emoji or unicode symbols.

## Imagery
- Use real photography of business owners: warm, natural, not over-saturated. Mask it in circles or set it in clean rectangles on Sunlit.
- Use a placeholder rather than a generated or clip-art illustration.
