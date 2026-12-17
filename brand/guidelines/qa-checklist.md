# Pre-Handoff QA Checklist

Run this on **any** Fundwell screen. The last section applies only to offer and funding flows.

## Layout
- [ ] The layout comes from the task. It isn't reshaped to look like a reference screen.
- [ ] Sibling rows use flex/grid with gap. Metric rows and chip rows span the width evenly.
- [ ] Vertical rhythm is even. Spacing is generous, not cramped.

## Type
- [ ] Only Early Sans Variable and IBM Plex Sans render. **No monospace** (check the computed font-family on numbers).
- [ ] Titles are Early Sans 500 in `#001428`. No 700 headings.
- [ ] Body text is `#001428`, not gray.
- [ ] Labels are Early Sans 500 in `rgba(0,20,40,0.75)`.
- [ ] Numbers are Early Sans 600.
- [ ] **Every font size is on the scale** for the layout type: focused (≤ ~800px) or wide desktop (> ~1000px, `typography.md` §2b). Don't mix the two scales.
- [ ] No text is set in Fundwell Blue except links and interactive text.

## Color & shape
- [ ] Only brand colors, or brand colors at opacity. No invented hex values and no decorative gradients.
- [ ] Every button has a 40px radius. Cards and callouts use 8px. Panels and chips use 12px. Toggles use 7px.
- [ ] No dotted or dashed button borders.

## Interaction
- [ ] `tokens.css` hover classes are loaded and applied.
- [ ] Primary buttons hover to `#0034BD`, with text that stays white.
- [ ] Secondary buttons have a `1.5px #001428` outline (never gray) and invert to a `#001428` fill with white text on hover.
- [ ] Soft buttons and unselected toggles deepen within the light-blue family.
- [ ] Selected and active items have no hover, no blue outline, and no blue text.
- [ ] Clickable cards lift 2px. Static cards don't.
- [ ] Inputs show the blue focus ring. Errors show red with a message.
- [ ] Every submit action actually works.

## Content & assets
- [ ] Buttons and labels are Title Case. Headings and body are sentence case. Tags are ALL CAPS.
- [ ] No emoji or unicode decoration.
- [ ] The logo is the official SVG, 22px tall in the top bar.
- [ ] Brand icons are undistorted. The mark and partner logos are used only for identity.

## Offer & funding flows only
- [ ] Payments are labeled "Est." or "Estimated". APR is shown on LOC.
- [ ] The credit callout reads: Clicking "Accept This Offer" will **NOT** affect your credit score.
- [ ] The slider thumb grows on hover and drag. The coach tooltip appears after Need More Capital, has centered text, and dismisses on drag.
- [ ] The request form CTA sits directly under the textarea and submits.
- [ ] No internal pricing fields are visible to clients.
