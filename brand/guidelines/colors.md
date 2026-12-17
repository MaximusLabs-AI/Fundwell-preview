# Colors

## Core palette and roles

| Token | Hex | Role |
|---|---|---|
| Fundwell Blue | `#0043F2` | Primary CTA fill, links, selected states, term-badge numerals, product icons, slider thumb |
| Fundwell Dark Blue | `#0034BD` | **Hover and pressed** state for anything Fundwell Blue |
| Deep Current | `#4369CC` | Muted secondary blue. Admin icons only |
| Morning Drive | `#7FA1F8` | Slider unfilled track (at **50%**), inner panel tint (at **8%**) |
| Royal Blue | `#180AFA` | Endpoint of the slider fill gradient. Nowhere else |
| Dark Well | `#001428` | **Primary ink**: H1s, body copy, numbers, tag text |
| Dark Well @ 75% | `rgba(0,20,40,0.75)` | Eyebrow and field labels ("Monthly Equivalent", "Sample Draw") |
| Dark Well @ 72% | `rgba(0,20,40,0.72)` | Secondary UI text (inactive toggle text) |
| Dark Well @ 50% | `rgba(0,20,40,0.50)` | Muted: slider bounds, fine print, table headers |
| Dark Blue | `#012C59` | Copy inside Sunlit callouts |
| Sunlit | `#F8F4F0` | Callout strips, request box, approved-amount panel |
| White | `#FFFFFF` | Page and card surface |
| Light Gray | `#E6E6E6` | Default border and divider |
| Light Gray Strong | `#D0D0D0` | Unselected radio/checkbox ring, dividers. **Never a button outline** |
| Green Velour | `#24BC8F` | Success: uploaded, accepted, approved |

## Blue washes (light-blue family)
| Token | Value | Use |
|---|---|---|
| Blue 300 | `#B5C9FB` | Soft borders, dropzone dashed border, toggle hover border |
| Wash | `#EAF0FE` | Soft button fill ("Need More Capital?"), inactive toggle fill |
| Wash 2 | `#DCE7FD` | Hover state for soft buttons and toggles |
| Panel | `rgba(127,161,248,0.08)` | Inner tinted panels inside a card (e.g. the estimator panel, icon boxes) |

## Card-corner tag colors
Tags always use `#001428` text on a pastel fill:
| Tag | Fill |
|---|---|
| LOWEST TOTAL COST | `#DEF5EC` (green) |
| RECOMMENDED TERM (with blue star icon) | `#DDE7FE` (blue) |
| LOWEST MONTHLY EQUIVALENT | `#ECE7FB` (purple) |

## Status colors
| State | Text/Border | Background |
|---|---|---|
| Success | `#24BC8F` | `#E6F7F1` |
| Error (validation) | `#C7402E` | `#FCF2F0` |
| Disabled button | white text | `#C7CDD4` |

## Rules
1. **Blue is for interaction, not for text.** Never set body copy, subheaders, or H1s in Fundwell Blue. Dark Well is the ink.
2. **Body copy is `#001428`.** Do not use grays or `text2` for subheaders. This was corrected several times.
3. **Labels are `#001428` at 75%.** Write it as `rgba(0,20,40,0.75)`, not as a different gray hex.
4. **Opacity tints come from brand colors.** Write a tint as the brand color at an opacity (Morning Drive @ 50%, Dark Well @ 75%). Don't invent new hex values.
5. **Gradients are limited to one place:** the slider fill (`#0043F2 → #180AFA`). No gradient backgrounds, buttons, or cards.
6. **Campaign accents** (pinks, purples, Champagne) are not used in portal UI. The only exception is the purple tag fill above.
7. **White-label builds** swap the accent and CTA through a single `THEME` object (accent color, CTA fill, CTA hover). Keep the structure, type, radii, and hover logic exactly the same.
