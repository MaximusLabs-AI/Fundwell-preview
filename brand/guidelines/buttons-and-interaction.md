# Buttons & Interaction

Every clickable element has a hover, and the right hover depends on the element's type. Don't give every button the same hover. Find the type in the table below and apply its class from `tokens/tokens.css`.

## Button types

| Type | Rest | Hover | Class | Use for |
|---|---|---|---|---|
| **Primary** | Fill `#0043F2`, white text | Fill `#0034BD`, **text stays white** | `fw-blue` | The single main action of a view or section (Save, Continue, Submit, Get Started, Accept) |
| **Secondary** | White fill, `#001428` text, **`1.5px solid #001428` border** (Dark Well outline, never gray) | Fill `#001428`, white text, border `#001428` (outline and text colors become the fill) | `fw-secondary` | Cancel, Back, Decline, neutral alternatives |
| **Outlined blue** | White fill, `#0043F2` text, `1.5px #0043F2` border | Fills `#0043F2`, white text. A chevron icon rotates 180° | `fw-invert` | Expand / Show More / Compare All |
| **Soft** | Fill `#EAF0FE`, `#0043F2` text, no border | Fill `#DCE7FD`, text `#0034BD` (stays in the light-blue family) | `fw-soft` | Low-emphasis or helper actions (Add Another, Need Help?, Need More Capital?) |
| **Toggle / chip, unselected** | Fill `#EAF0FE` or white, `rgba(0,20,40,0.72)` text, `1px #E6E6E6` | Fill `#DCE7FD`, text `#001428`, border `#B5C9FB` | `fw-toggle` | Tabs, filters, segmented options, chips |
| **Toggle / chip, selected** | Fill `#0043F2`, white text | **No hover** (already active) | none | The active option |
| **Text link / icon button** | `#0043F2` | `#0034BD` (text and svg stroke) | `fw-blue-text` | Inline links, phone numbers, close ×, remove, row actions |
| **Disabled** | Fill `#C7CDD4`, white text, `not-allowed` cursor | No change | none | An action whose requirements aren't met. Pair it with a helper line saying why |

### Specs for every button
- `border-radius: 40px`. Always a full pill.
- IBM Plex Sans, **600**, 14–17px. Label in **Title Case**.
- Standard padding is `10px 18px` (compact) to `15px 28px` (large). A full-width CTA uses `padding: 15px` and `font-size: 16px`.
- Icons sit to the right of the label and inherit its color. Use the chevron style. No "+" prefixes.
- No dotted or dashed outlines, and no outline on a primary button.
- Use one primary button per view or section.

## Hover decision rules
1. **Already active means no hover.**
2. **Fundwell Blue elements hover to `#0034BD`.** This applies only to Fundwell Blue elements.
3. **White buttons invert.** Their outline and text color become the fill.
4. **Soft and light-blue elements deepen within their own family.** They never jump to dark blue.
5. **Primary text never changes color on hover.**

## Cards and rows
- A clickable card uses `fw-card`: `translateY(-2px)` and shadow `0 6px 24px rgba(0,20,40,0.10)`.
- A clickable table or list row uses a `#F7F9FE` background on hover.
- **Selected items:** no blue outline, no blue text. Show selection with a filled control (radio, check, switch) and/or expanded content.
- Static, non-clickable cards don't get hover effects.

## Forms
- Focus: `#0043F2` border plus a 3px `rgba(0,67,242,0.15)` ring.
- Error: `#C7402E` border plus a message and icon below.
- Every submit action must actually submit. Put the submit button directly below the fields it submits.

## Press, focus, motion
- Press: `translateY(1px)`, `opacity .95`. No scale-down, no bounce.
- Keyboard focus is always visible: a 2px `#0043F2` outline with a 2px offset, shown only on keyboard focus (`:focus-visible`). It ships in `tokens.css`; don't remove it.
- Durations: 150ms for color, 160ms for card lift, 120ms for small controls. All use ease.
- Enter animations, if used: fade plus a 10–16px rise over 200–360ms. No parallax and no attention-seeking loops. The one exception is the coach tooltip in `patterns/offer-flow.md`.
