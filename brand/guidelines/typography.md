# Fundwell Typography Guidelines

This is the Fundwell type system for every product and web surface. It's the source of truth for font usage, and it was set during design review of Fundwell's portal screens. Apply it to any layout. The specific examples below (amounts, rates, term badges) come from funding screens, but the same roles work everywhere: titles, labels, values, body, buttons, and fine print.

---

## 1. The two-family system

Only **two** typefaces are used. There is **no monospace** anywhere — earlier drafts used a mono font for numbers; that was removed. All numbers (amounts, rates, payments) are set in the display face.

| Family | Role | Where |
|---|---|---|
| **Early Sans Variable** | **Display** — headings, all large numbers, eyebrow/field labels, term badges, tags | Anything that should feel branded or "lifted" — H1s, dollar amounts, APR/factor values, monthly equivalents, term numbers, the small ALL-CAPS labels |
| **IBM Plex Sans** | **Body / UI** — running text, helper text, button labels, table cells, form inputs, footnotes | Everything that is a sentence, a control label, or fine print |

```css
/* loaded via @font-face in the host HTML — both are variable fonts */
@font-face { font-family: "Early Sans Variable"; src: url("fonts/EarlySansVariable-Regular.ttf") format("truetype-variations"); font-weight: 300 700; }
@font-face { font-family: "IBM Plex Sans";       src: url("fonts/IBMPlexSans-Variable.ttf")     format("truetype-variations"); font-weight: 300 700; }
```

```js
// the only two font tokens used in code
display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif"  // headings + numbers + labels
body:    "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"        // body + UI
```

`<body>` defaults to **IBM Plex Sans / #001428**; `button`, `input`, `textarea` all inherit it. Display is applied explicitly where needed.

> **Rule of thumb:** if it's a number the user is meant to read as a value, or a heading/label, it's **Early Sans**. If it's a sentence or a control, it's **IBM Plex Sans**.

---

## 2. The type scale

| Token / use | Family | Size | Weight | Color | Notes |
|---|---|---|---|---|---|
| **Page H1** (`sectionTitle`) | Early Sans | 32px | 500 | `#001428` | `line-height 1.1`, `letter-spacing -0.03em`. Sentence case. |
| **Hero amount** (approved figure) | Early Sans | 60px | 600 | `#001428` | `letter-spacing -0.02em`, `line-height 1`. The single biggest number on a screen. |
| **Card / category title** (`catTitle`) | Early Sans | 23px | 500 | `#001428` | `line-height 1.15`, `letter-spacing -0.02em`. |
| **Big value** (the main amount inside a card or panel) | Early Sans | 36px | 600 | `#001428` | `letter-spacing -0.01em`. Reserve 60px for a single page-level hero figure. |
| **Term badge number** | Early Sans | 24px | 600 | `#0043F2` | "months" beneath it: 11px / 500 / blue @85%. |
| **Detail value** (APR, payment, cost, monthly equiv.) | Early Sans | 26px | 600 | `#001428` | The lifted metrics in a card's detail row. |
| **Detail / eyebrow label** | Early Sans | 14–15px | 500 | `rgba(0,20,40,0.75)` | Sits above each value. **Title Case**, e.g. "Monthly Equivalent", "Factor Rate", "Cost of Funding". |
| **ALL-CAPS tag label** (card corner) | Early Sans | 12.5px | 500 | `#001428` | `letter-spacing 1`, `text-transform: uppercase`. e.g. "RECOMMENDED TERM". |
| **Small heading** (side-column block, callout title, list-group title) | Early Sans | 17px | 500 | `#001428` | `line-height 1.3`. Use for any heading smaller than a card title. |
| **List row** (label · value rows in a panel/table-like list) | Early Sans | label 15px / value 17px | 500 / 600 | label `rgba(0,20,40,0.75)` · value `#001428` | Rows separated by `1px #E6E6E6`, `13px` vertical padding, value right-aligned. |
| **Text link / inline action** | IBM Plex Sans | 15px | 600 | `#0043F2` → `#0034BD` hover | Title Case when it acts like a button. |
| **Body / subheader** | IBM Plex Sans | 15px | 400 | `#001428` | `line-height 1.55`. Bolded inline emphasis at weight 600. Use for side-column descriptions too, not gray 14px. |
| **Helper / "why" text** (`whyBar`) | IBM Plex Sans | 14px | 400 | `#012C59` | `line-height 1.5`. |
| **Button label** | IBM Plex Sans | 14–17px | 600 | white / blue | **Title Case**. Pill buttons. |
| **Table header** (admin) | IBM Plex Sans | 11px | 600 | `rgba(0,20,40,0.50)` | `letter-spacing 0.3`. |
| **Table cell / form input** (admin) | IBM Plex Sans | 13px | 400–500 | `#001428` | |
| **Footnote / fine print** | IBM Plex Sans | 12–12.5px | 400 | `rgba(0,20,40,0.50)` | `line-height 1.5`. |

---

## 2b. Desktop scale for wide layouts

The scale above is tuned for **focused, single-column screens around 800px wide** (sliders, forms, checkout). On **wide, multi-column desktop layouts** (content wider than about 1000px, side-by-side cards, a sidebar plus main area) those sizes read too small. Step up to this scale. Weights, colors, and families stay the same.

| Role | Focused (≤ ~800px) | **Wide desktop (> ~1000px)** |
|---|---|---|
| Page H1 | 32 | **44** |
| Card / section title | 23 | **26** |
| Main amount in a card | 36 | **48** |
| Detail metric value | 26 | **30** |
| Small heading | 17 | **19** |
| List row value | 17 | **19** |
| Body / subheader | 15 | **16–17** |
| Labels / eyebrows | 15 | **16** |
| Callout text | 14 | **16** |
| Buttons | 16 | **17** (padding 17px) |
| Links | 15 | **16** |
| Tags, fine print | 12.5 / 12 | unchanged |

Rule: **choose the scale from the layout's width and density, then stay inside that scale.** Never mix the two on one page. If type looks tiny, the layout probably needs the wide scale.

--- Color pairing rules

Type color is as standardized as the fonts. The defaults:

| Text role | Color | Hex |
|---|---|---|
| Primary ink (headings, values, body) | Dark Well | `#001428` |
| Eyebrow / detail labels | Dark Well @ 75% | `rgba(0,20,40,0.75)` |
| Muted (bounds, footnotes, helper) | Dark Well @ 50% | `rgba(0,20,40,0.50)` |
| "Why" / supporting copy | Dark Blue | `#012C59` |
| Links, interactive text, term numbers | Fundwell Blue | `#0043F2` |
| Success (approved, uploaded) | Green Velour | `#24BC8F` |
| On-blue / on-dark fills | White | `#FFFFFF` |

- **Body copy is `#001428`, never a gray.** Inline emphasis stays `#001428` but goes weight 600 (don't recolor it).
- Eyebrow labels are **always** `rgba(0,20,40,0.75)` at weight 500 — this is the most-repeated label treatment and must be consistent.
- Never set body or headings in Fundwell Blue; blue is reserved for interactive text and the term-badge number.

---

## 4. Casing & punctuation

- **Sentence case** for headings, subheaders, and body. ("Congrats! You're approved for a $150,000 line of credit.")
- **Title Case** for: **button labels** ("Accept This Offer", "Submit Documents", "View Offers"), detail/eyebrow **labels** ("Monthly Equivalent", "Cost of Funding", "Payback Timeframe"), and **product names** ("Line of Credit", "Revenue-Based Financing").
- **ALL CAPS** only for the small card-corner **tags** ("RECOMMENDED TERM", "LOWEST TOTAL COST") — set in Early Sans 500 with `letter-spacing: 1`.
- **No emoji, no unicode decoration** (★ ◆ ↗) in any text. Iconography is separate SVG, never inline glyphs.
- Em dashes — used to join clauses, per brand voice.

---

## 5. Weights — the allowed set

Keep weights tight and intentional:

- **400** — body text, helper text, footnotes, table cells (IBM Plex Sans only).
- **500** — H1, card titles, eyebrow/detail labels, "months" sub-label, UI medium. (Early Sans display weight is 500; this is the brand's display weight.)
- **600** — all numeric values, button labels, inline emphasis, table headers, tag-adjacent strong text.

Do **not** use 700/bold for headings — the brand display weight is **Medium (500)**. Weight 600 is the heaviest used, reserved for numbers and buttons.

---

## 6. Common mistakes to avoid (caught during this build)

1. **Don't use a monospace font for numbers.** Mono is a no-go. All figures are Early Sans Variable.
2. **Don't set body/subheaders in gray or `text2`.** Body copy is `#001428`.
3. **Don't render eyebrow labels in IBM Plex Sans.** They're Early Sans 500 / `rgba(0,20,40,0.75)`.
4. **Don't bold headings to 700.** Display weight is 500.
5. **Don't use sentence case on buttons.** Buttons are Title Case.
6. **Don't recolor inline emphasis** — keep it `#001428`, just bump to weight 600.

---

## 7. Quick reference (copy-paste tokens)

```js
const TYPE = {
  h1:        { fontFamily: display, fontSize: 32, fontWeight: 500, color: '#001428', lineHeight: 1.1,  letterSpacing: '-0.03em' },
  heroAmt:   { fontFamily: display, fontSize: 60, fontWeight: 600, color: '#001428', lineHeight: 1,    letterSpacing: '-0.02em' },
  cardTitle: { fontFamily: display, fontSize: 23, fontWeight: 500, color: '#001428', lineHeight: 1.15, letterSpacing: '-0.02em' },
  value:     { fontFamily: display, fontSize: 26, fontWeight: 600, color: '#001428' },
  label:     { fontFamily: display, fontSize: 14, fontWeight: 500, color: 'rgba(0,20,40,0.75)' },
  tag:       { fontFamily: display, fontSize: 12.5, fontWeight: 500, color: '#001428', letterSpacing: 1, textTransform: 'uppercase' },
  body:      { fontFamily: body,    fontSize: 15, fontWeight: 400, color: '#001428', lineHeight: 1.55 },
  helper:    { fontFamily: body,    fontSize: 14, fontWeight: 400, color: '#012C59', lineHeight: 1.5 },
  button:    { fontFamily: body,    fontSize: 16, fontWeight: 600 },
  fine:      { fontFamily: body,    fontSize: 12, fontWeight: 400, color: 'rgba(0,20,40,0.50)', lineHeight: 1.5 },
};
```

> Built as a working design reference (in-browser React/Babel). When porting to production, map these to your component library's typography tokens — the family/size/weight/color/casing relationships above are the spec.
