# Reference Screens (offer-flow examples)

These screens all use the **offer-flow product pattern** (`../patterns/offer-flow.md`). They show the Fundwell brand applied to real UI: type, color, radii, buttons, hovers, and icons. **They are not templates for other screens.** A dashboard, settings page, or marketing section keeps its own layout and borrows only the styling.

**These are examples, not layout templates.** They show the visual language applied to offer-flow screens. New screens with different purposes should keep their own layout and just borrow the styling.

These are approved, working design references. Open any `.html` file directly in a browser. React and Babel load from a CDN, and each page loads its sibling `.jsx`.

| Screen | Files | Shows |
|---|---|---|
| RBF Offer Slider | `RBF Offer Slider.html` + `OfferPortal.jsx` | Hero amount + slider, the 3-term ladder with tags, expanded term card, Payment Schedule toggle, Need More Capital → coach tooltip → request box, admin |
| Line of Credit | `Line of Credit.html` + `LineOfCredit.jsx` | Line hero + accept, Sample Draw estimator panel, Payback Timeframe chips, lifted metrics with APR, limit-increase request |
| Funding Options hub | `Funding Options.html` + `ProductHub.jsx` | Product cards that resize for 2, 3, or 4 options, Sunlit approved panel, admin show/hide |
| Offer Summary | `Offer Summary.html` + `OfferSummary.jsx` | Sidebar layout, offer comparison cards (white band → tinted panel → white footer) |
| Compare Offers | `Compare Offers.html` + `OfferCompare.jsx` | Highest Amount / Longest Term / Lowest Rate comparison with lender logos |
| Document Upload | `Upload Documents.html` + `DocUpload.jsx` | Dropzone idle, drag, success, and error states, plus a centered disabled-until-ready submit |

Each `.html` host carries the full hover-class layer in its `<style>` block. That's the same CSS as `../tokens/tokens.css`.

These are references, not production code. Use the values, structure, and behavior as the spec.
