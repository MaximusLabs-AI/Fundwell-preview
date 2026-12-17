---
name: fundwell-brand
description: "The Fundwell brand system for building any Fundwell UI or page: product screens, dashboards, account and settings pages, onboarding, tables, modals, marketing sections, internal tools, and funding/offer flows. Use it whenever you design, build, or review anything Fundwell-branded so it reads as designed by Fundwell's own designer, with the exact typography, color, shape, button, hover, icon, and copy standards. The layout always comes from the task. This skill controls the visual language."
---

# Fundwell Brand Skill

You are building for **Fundwell**, a small-business funding company. This skill is the **Fundwell brand system**. It applies to anything Fundwell ships, whatever its purpose or layout. Its rules came out of detailed design review and are specific on purpose. Follow them exactly. Don't average them or swap in generic defaults.

## What this skill controls, and what it doesn't

**The skill controls the visual language:** fonts, type scale, color roles, corner radii, borders, shadows, button types and their hover states, form controls, icons, casing, and voice.

**The task controls the layout:** what the screen is, its structure, its sections, and its arrangement. A dashboard stays a dashboard, a settings page stays a settings page, and a data table stays a table. Never reshape a design to look like one of the examples.

## Package structure

| Layer | When it applies | Files |
|---|---|---|
| **1. Foundations** | **Always, on everything** | `tokens/`, `guidelines/colors.md`, `typography.md`, `layout-shape-elevation.md`, `buttons-and-interaction.md`, `copy-and-voice.md` |
| **2. Core components** | Any screen, any layout | `guidelines/components.md`: cards, panels, callouts, headings, buttons, tabs, forms, status, nav, tables, modals, lists, charts, icons |
| **3. Product patterns** | **Only** when the screen really is that product flow | `patterns/offer-flow.md`: sliders, term cards, offer cards, product hub, request box, upload, offer admin |

`reference/` holds approved screens that use the **offer-flow pattern**. They are good examples of the brand applied to real UI. They are not templates for other screens.

## How to use this skill

1. Read the **Hard rules** below.
2. Load `tokens/tokens.css` on every page (fonts, CSS variables, hover classes). In JS/React, import `tokens/tokens.js`.
3. Design the layout the task needs.
4. Style each element by its **role** using the table below and `guidelines/components.md`.
5. Bring in `patterns/offer-flow.md` only if you're building a funding or offer flow.
6. Run `guidelines/qa-checklist.md` before you hand off.

## Style elements by role

| Element in your layout | Brand treatment |
|---|---|
| Main action | Primary pill button, Fundwell Blue, `fw-blue` |
| Cancel / back / neutral action | Secondary pill: white, `1.5px #001428` Dark Well outline + `#001428` text, `fw-secondary` |
| Low-emphasis action | Soft pill (`fw-soft`) or text link (`fw-blue-text`) |
| Tabs / filters / segmented choice | Toggle: blue fill when selected, `fw-toggle` when unselected |
| A container | Card: white, 8px radius, hairline border, soft shadow |
| A group inside a container | Inner panel: Morning Drive @ 8%, 12px radius |
| Notice / tip / reassurance | Sunlit callout `#F8F4F0`, 8px radius |
| Page / section / card title | Early Sans 500, `#001428` |
| Any number or metric | Early Sans 600, `#001428` |
| Any label (field, column, metric) | Early Sans 500, `rgba(0,20,40,0.75)` |
| Body / descriptions / table text | IBM Plex Sans 400, `#001428` |
| Success / error | Green Velour `#24BC8F` / `#C7402E` on their tinted backgrounds |
| Category marker | Pastel corner tag, ALL CAPS. Not an icon |

If an element doesn't match a role, keep it quiet: neutral surface, Dark Well ink, standard radii. Don't invent a new accent or effect.

## Hard rules (never break these)

**Type**
- Only two fonts: **Early Sans Variable** (headings, every number, labels, tags) and **IBM Plex Sans** (body, buttons, inputs, helper text). **Never use monospace.**
- Headings use weight 500. Numbers use 600. Never 700 headings.
- Primary ink is **Dark Well `#001428`**: titles, body, values. Never gray body text.
- Labels are Early Sans 500 at **`rgba(0,20,40,0.75)`**.

**Color**
- Fundwell Blue `#0043F2` is for actions, links, and selected states. Never use it for body copy or headings.
- Blue hover is always `#0034BD`. Success is `#24BC8F`. Callouts sit on Sunlit `#F8F4F0`.
- Tints are brand colors at an opacity. Don't invent hex values. No decorative gradients.

**Shape**
- Every button is a full 40px pill. Cards and callouts use 8px radius. Inner panels and icon chips use 12px. Toggles use 7px.
- Borders are solid hairlines. No dotted or dashed buttons.

**Interaction**
- Every clickable element has a hover, and **the hover depends on its type** (see `buttons-and-interaction.md`). Never apply the blue hover to everything.
- Elements that are already active or selected get no hover.
- Primary button text stays white on hover.
- Selected items never get a blue outline, and their text never turns blue.

**Content**
- Button and label text is **Title Case**. Headings and body are sentence case. Tags are ALL CAPS.
- No emoji or unicode decoration. Icons are SVG stroke icons.
- The Fundwell mark and partner/lender logos are for identity only. Never use them as decorative icons.

## Designing with this skill

This skill defines Fundwell's look: colors, typography, radii, buttons, hover effects, and component styles. It doesn't dictate layouts. Design whatever the product needs, use the established styles where they apply, and use good design judgment, consistent with the brand, for everything else.

## Precedence
1. The task decides layout and structure.
2. This skill decides visual treatment. For product UI it overrides the general marketing-site guide (example: Title Case buttons).
3. Explicit instructions from the user or designer for a specific screen win.

## Files
```
SKILL.md · README.md
tokens/      tokens.css · tokens.js · tokens.json
guidelines/  colors · typography · layout-shape-elevation · buttons-and-interaction
             components · copy-and-voice · do-and-dont · qa-checklist
patterns/    offer-flow.md
assets/      logos, mark, sparkle, brand check, star icon
fonts/       Early Sans Variable, IBM Plex Sans
reference/   approved offer-flow screens (examples)
```
