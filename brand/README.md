# Fundwell Brand Package: Engineering Handoff

This is the **Fundwell brand system** for product and web UI. It's written so AI coding agents and engineers produce work that looks like it came from Fundwell's own designer. Use it for **any** Fundwell surface, including dashboards, account and settings pages, onboarding, tables, modals, marketing pages, internal tools, and funding flows.

**Layout belongs to the task. Styling belongs to this package.** Nothing here forces a screen into a particular structure.

## Structure
| Folder | What it is | When to use it |
|---|---|---|
| `tokens/` | `tokens.css` (fonts, CSS variables, every hover class, slider, animation), `tokens.js`, `tokens.json` | Always |
| `guidelines/` | Colors, typography, layout/shape/elevation, buttons and interaction, **core components**, copy, do-and-don't, QA checklist | Always |
| `patterns/offer-flow.md` | Product pattern for funding offers: sliders, term cards, offer comparison, product hub, upload, offer admin | Only for those flows |
| `reference/` | Approved offer-flow screens you can open in a browser | Examples of the brand in use, not templates |
| `assets/`, `fonts/` | Official logos, brand icons, and font files | Always |

## For AI agents
Load `SKILL.md` as the skill entry point. It explains the layers, the role-to-style mapping, and the hard rules.

## For engineers
Read `guidelines/` in order: colors → typography → layout-shape-elevation → buttons-and-interaction → components → copy-and-voice → do-and-dont. Then use `qa-checklist.md` as your definition of done.

```html
<link rel="stylesheet" href="tokens/tokens.css">
```
```js
import { V, RADIUS, TYPE } from './tokens/tokens.js';
```

## Failures seen in the first real implementation
1. The hover CSS layer wasn't ported, so nothing had hover states.
2. Titles and labels had the wrong color or weight.
3. Selected items got blue outlines.
4. Brand icons were missing or distorted.
5. Primary button text went dark on hover.
6. A form couldn't be submitted.

Check for these first on any build.
