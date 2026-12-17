# Pattern: Offer & Funding Flows

**This is one product pattern, not the brand.** Use this file **only** when you're building a funding offer, slider, product selector, offer comparison, document upload, or offer admin screen. Everything else (dashboards, settings, account pages, marketing, onboarding, email, tables, reports) uses `guidelines/components.md` and the universal rules, and keeps its own layout.

The screens in `reference/` show this pattern in use.

---

## 0. Offer-flow interactions

**Range slider.** Track 10px tall, 5px radius. Unfilled part is Morning Drive @ 50%. Filled part is a `#0043F2 → #180AFA` gradient driven by a `--fill` CSS variable. Thumb is a 20px Fundwell Blue circle with a 3px white border, and it grows to 23px on hover and drag. Step is $5,000, with muted bounds under the track. (The styles are in `tokens.css`.)

**Coach tooltip.** Shows after **Need More Capital?**: white background, Fundwell Blue 13/600 text, centered, 210px wide, 10px radius, border, shadow `0 8px 24px rgba(0,20,40,0.16)`, with a caret. It follows the slider thumb, bobs 5px every 1.6s (`fw-coach`), and disappears on the first drag. Copy: "Drag the slider to request a higher amount."

**Request flow.** The reason textarea sits in a Sunlit box. The CTA (Fundwell Blue, Title Case) goes directly under it and must actually submit. The note below reads "A Fundwell representative will review your request and follow up within 1 business day."

**Offer-flow copy.** Label every payment "Est." or "Estimated". The credit callout is: Clicking "Accept This Offer" will **NOT** affect your credit score. RBF uses Factor Rate (`1.40x`), Cost of Funding, and Monthly Equivalent. LOC uses APR (always shown), Sample Draw, and Payback Timeframe. Say "Funding Amount" (not "Total Payback") and "Cost of Funding" (not "Cost of Capital"). Internal pricing fields (buy rate, margin, funder) are never shown to clients.

---

## 1. Hero / amount card (offer slider)
- White card (`8px` radius, card border, card shadow), padding `34px 28px`, content centered.
- Amount: Early Sans **60px / 600**, `#001428`, `letter-spacing -0.02em`.
- Under the amount: **brand check icon** (`assets/fundwell-check.svg`, 20px) + "You're approved for $75,000" in 14px secondary text. The dollar value is a token and always shows the highest approved amount.
- Slider below with min/max bounds.
- At max: a full-width **soft** "Need More Capital?" button.
- LOC version: the hero holds the line amount, a full-width "Accept This Offer" button, the Sunlit credit note, and then the Sample Draw slider inside a tinted panel. The slider readout is compact: label on the left, amount on the right at about 30px, so it doesn't compete with the hero number.

## 2. Term card (term ladder)
Header row grid: `auto 1fr 1fr auto`, `align-items: center`, `column-gap: 28px`.
1. **Term badge:** 62×62, white, `1px #E6E6E6`, **14px radius**. The number is Early Sans 24 / 600 in **Fundwell Blue**, with "months" underneath at 11px / 500 blue @85%.
2. **Monthly Equivalent\*:** label (15px, `rgba(0,20,40,0.75)`) + value (Early Sans 26 / 600, `#001428`) with a "/mo" suffix (15px / 500 muted). Center the group in its column, with the value left-aligned under its label.
3. **Factor Rate / APR:** same treatment as above.
4. **Radio:** 26px circle. Unselected: `2px #D0D0D0` ring. Selected: filled `#0043F2` with a white check.

When expanded (selected):
- A full-bleed `#E6E6E6` divider, then a 4-column detail grid: **Funding Amount · Est. Weekly Payment · Payment Schedule (toggle) · Cost of Funding**.
- A full-width primary **Accept This Offer** button.
- A Sunlit callout with the sparkle icon: Clicking "Accept This Offer" will **NOT** affect your credit score.

Rules:
- Only show **three** labeled terms by default (shortest, middle, longest). "Compare All N Term Options" (`fw-invert`) expands the full ladder.
- Terms run shortest to longest. A shorter term always costs less.
- **No blue outline and no blue text on the selected card.**

## 3. Card-corner tag
- Absolutely positioned at `top: 0; left: 0`, flush with the card corner, `border-radius: 0 0 12px 0`, `padding: 8px 16px`.
- Early Sans **500**, 12.5px, **ALL CAPS**, `letter-spacing: 1`, text `#001428`.
- Fills: LOWEST TOTAL COST `#DEF5EC` · RECOMMENDED TERM `#DDE7FE` (with the 17px Fundwell Blue star-circle icon from `assets/star-circle.svg` before the text) · LOWEST MONTHLY EQUIVALENT `#ECE7FB`.
- Tags replace icons for categories. Never use the Fundwell/lender mark as a category icon.

## 4. Segmented toggle (Payment Schedule)
- Buttons with a 6px gap, `padding: 4px 13px`, 14.5px, **7px radius**.
- Active: `#0043F2` fill, white text, no hover.
- Inactive: `#EAF0FE` fill, `rgba(0,20,40,0.72)` text, `1px #E6E6E6` border, `fw-toggle` hover.
- If there's only one frequency, show static text instead of a toggle.

## 5. Payback-timeframe chips (LOC)
- Labeled "Payback Timeframe" (Title Case, label style).
- Chips stretch to fill the full row evenly (`flex: 1` or equal grid columns), so they're the same width with no ragged right edge.
- Selected chip: Fundwell Blue fill, white numerals. Unselected: white with a border and `fw-toggle` hover.
- Under the chips, show the results as **lifted metrics**, not as a sentence: Funding Amount · APR · Est. Weekly Payment · Cost of Funding, spread evenly with `space-between`. APR must always be shown for LOC.

## 6. Sunlit callout ("why bar")
- `#F8F4F0`, **8px radius**, `padding: 16px 20px`, flex with a 12px gap, center-aligned.
- Sparkle icon (`assets/fundwell-sparkle.svg`, 20px) at the start.
- Copy: IBM Plex Sans 14px / 400, `#012C59`, line-height 1.5. Emphasis words use `<strong>` (e.g. **NOT**).
- No "Why this offer:" bold prefix. Just the sentence.

## 7. Request box (above approved amount)
- Sunlit `#F8F4F0`, 8px radius, `padding: 24px 26px`. It expands the slider section to include the inputs.
- Alert row: 19px `alert-circle` icon + message in IBM Plex Sans **500**, 14.5px, `#001428`.
- Textarea: white, `1px #E6E6E6`, 8px radius, 4 rows, resizable, 14px.
- Full-width **Fundwell Blue** CTA directly under the textarea ("Request Additional Funding" / "Request a $X Limit"), `fw-blue`, and it must be clickable.
- Review note centered beneath, muted 12.5px.

## 8. Product card (Funding Options hub)
- White card, 8px radius, card shadow, `padding: 32px 24px 28px`, centered. Each card is `flex: 1 1 240px` with a max of about 380px. The container's max-width scales with the card count, so two cards render wider than three, and three wider than four.
- Icon chip: 64×64, **12px radius**, fill `#7FA1F814` (Morning Drive @ 8%), 32px stroke icon in **Fundwell Blue**.
- Product name: Early Sans 22 / 500, top-aligned with a min-height so one- and two-line names line up.
- Approved panel: Sunlit, 8px radius, `padding: 16px 18px`, label "Approved up to" (one line) + amount (Early Sans 27 / 600).
- Full-width primary **View Offers** button. Text stays white on hover.
- There's never a one-card state. A single approval routes straight to its slider.

## 9. Offer comparison card (Offer Summary / Compare)
- White outer card, `1.5px #E6E6E6` border, soft shadow, `padding: 14px`.
- **White header band**: "OPTION N" tag on the left, lender logo + name on the right.
- **Inner panel** (Morning Drive @ 8% wash, 12px radius): product name + amount, a divider, then a metric row in equal columns.
- Footer on white: primary Accept button on the right.
- Lender logos use the provided PNG/SVG at their native aspect ratio and size (46px). Don't add a shadow if the logo already has rounded corners.

## 10. Dropzone (Document Upload)
- Field label above it in Early Sans 500, label color.
- Idle: `1.5px dashed #B5C9FB`, wash fill, 12px radius, centered white 48px circle with a blue upload icon, "Drag and drop your file, or **browse**" (browse is a blue underlined `fw-blue-text` link), and "PNG, JPG, or PDF · up to 10 MB" muted.
- Drag-over: solid-feel `#0043F2` border, `#DCE7FD` fill.
- Filled: solid `1.5px #24BC8F` border, `#E6F7F1` fill, white circle with a green check, filename (Early Sans 16 / 600), size + "Uploaded", and a remove × (`fw-blue-text`).
- Error: `#C7402E` border and text on `#FCF2F0`, plus an alert icon.
- Submit is centered, larger, and disabled until every required file is present.

## 11. Admin table
- Container: white, 8px radius, `1px #E6E6E6`, card shadow, `padding: 18px`.
- Header row: 11px / 600, muted, `letter-spacing 0.3`. Cells: 13px, `#001428`, `1px #E6E6E6` top border.
- Inputs: 13px, 4px radius, `1px #E6E6E6`.
- Show / hide switch: a 38×22 pill track (blue when on, `#D0D0D0` when off) with an 18px white knob. Hidden rows dim to 50%.
- Admin lives on its own admin page or view. Keep it out of the client view.
- Internal-only fields (funder, buy rate, margin) never appear in the client UI.

## 12. Icons
- Use Lucide-style stroke icons: 2px stroke, round caps and joins, 24px viewBox. Never filled.
- Brand icons are in `assets/`: `fundwell-check.svg` (approval check), `fundwell-sparkle.svg` (callouts), `star-circle.svg` (Recommended tag). Render them at their native aspect ratio and never stretch them.
- No emoji or unicode symbols as icons.
