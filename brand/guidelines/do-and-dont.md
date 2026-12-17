# Do & Don't: corrections from design review

Every item below is a mistake that actually happened during Fundwell design review, along with the approved fix. AI-generated UI tends to repeat these. The Typography, Color, and Buttons sections apply to **every** Fundwell screen. The section marked *offer flows* applies only to that product pattern.

## Typography
| Don't | Do |
|---|---|
| Use a monospace font for numbers | Early Sans Variable for **all** numbers |
| Bold headings (700) | Headings at weight **500** |
| Set H1 in blue or a gray | H1 `#001428` |
| Set the subheader in muted gray | Subheader `#001428`, IBM Plex 15px |
| Put eyebrow labels in IBM Plex Sans, or a random gray | Early Sans 500, `rgba(0,20,40,0.75)` |
| Make big numbers fight each other (two 60px figures) | One hero number. Secondary readouts at about 30px |
| Let a label wrap onto two lines when there's room | Size it or reduce padding so it stays on one line |
| Recolor inline emphasis blue | Keep `#001428`, weight 600 |

## Color & surfaces
| Don't | Do |
|---|---|
| Put a solid blue outline on a selected or recommended card | No outline. Use a subtle shadow glow at most |
| Turn a selected card's text blue | Text stays `#001428` |
| Flood a whole card in blue wash | White card + a contained tinted inner panel + white header and footer bands |
| Use all-white cards with no structure | Define the sections: white band → tinted panel → white footer |
| Use low-contrast tag fills that are hard to see | Use the approved green / blue / purple tag fills with `#001428` text |
| Invent new hex values | Use brand colors, or brand colors at an opacity |

## Buttons & hover
| Don't | Do |
|---|---|
| Give secondary buttons a gray (`#D0D0D0`) outline | Dark Well `#001428` outline + text, inverting to a Dark Well fill on hover |
| Give every button the Fundwell Blue hover | Match the hover to the button type (see buttons-and-interaction.md) |
| Hover an already-active toggle | No hover on the active state |
| Hover a soft button to dark blue | Deepen within the light-blue family (`#DCE7FD`) |
| Let primary button text go dark on hover | Text stays white |
| Use sentence-case button labels | Title Case |
| Use dotted borders or a "+" on buttons | Solid, clean pills |
| Use a heavy outline on a soft button | No outline |
| Use an arrow that doesn't flip on the expand button | The chevron rotates 180° on hover (`fw-invert`) |

## Components (general + offer flows)
| Don't | Do |
|---|---|
| Use the Fundwell mark as a "Lowest Payment" icon | Use a colored tag in the card's top-left corner. The mark is reserved for the lender identity |
| Float a tag outside or above the card | Inside, flush in the top-left corner, `0 0 12px 0` radius |
| Use a "Customize ✎" link to reach the slider | Put the slider front and center. The amount drives everything |
| Show 5+ terms by default | Show 3 labeled terms, with "Compare All N Term Options" |
| Show a "Why this offer:" bold prefix | Just the sentence |
| Pin a sticky accept bar to the bottom of the screen | Put the Accept button inside the card or hero |
| Leave a request textarea with no working submit | Blue CTA directly under the textarea, and it fires |
| Leave out the coach tooltip after "Need More Capital?" | Include the bobbing, centered guide that dismisses on drag |
| Distort or stretch brand icons | Render the SVGs from `assets/` at their native aspect ratio |
| Size cards the same no matter how many there are | 2 cards render wider than 3, and 3 wider than 4 |
| Center-align values under left-aligned labels | Left-align each value to its own label |
| Space metrics unevenly, with dead space on the right | Spread them evenly across the full width |
| Mismatch padding above and below a section | Keep the vertical rhythm uniform |
| Show a term floor under 5 months (RBF) | Never quote below the configured term floor |

## Content
| Don't | Do |
|---|---|
| Use emoji or ★ ✓ in UI copy | SVG icons only |
| Say "Total Payback" or "Cost of Capital" on cards | "Funding Amount", "Cost of Funding" |
| Leave out APR on the Line of Credit | Always show APR |
| Show internal fields (buy rate, margin, funder) to the client | Admin-only |
