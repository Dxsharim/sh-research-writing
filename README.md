# S. H. Research Writing Services — Website

A premium, fully responsive static website (no build step, no backend).
Open `index.html` in any browser, or serve the folder with any static host
(e.g. `python3 -m http.server`) and deploy the three files as-is.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content, navigation, sections, contact form |
| `styles.css` | All styling (deep navy / white / gold, responsive breakpoints) |
| `script.js` | Menu, scroll animations, form validation, WhatsApp/email handoff |

## ✏️ Before publishing — add your real contact details

Edit the three constants at the **top of `script.js`**:

```js
const CONTACT_EMAIL   = "";                    // your email address
const CONTACT_PHONE   = "";                    // shown in the footer (optional)
const WHATSAPP_NUMBER = "EDIT_WHATSAPP_NUMBER"; // digits only, incl. country code
```

- `WHATSAPP_NUMBER` example: for +91 98765 43210 use `"919876543210"`.
  Until it is replaced, the WhatsApp buttons politely guide visitors to
  the enquiry form (no fake number is ever shown).
- Once `CONTACT_EMAIL` is set, form submissions open the visitor's email
  app addressed to you. If WhatsApp is set, submissions open WhatsApp
  instead, with the enquiry pre-filled.

Nothing is stored on the page itself — messages are sent from the
visitor's own email/WhatsApp app.

## Notes

- No testimonials, awards, statistics or fake contact details are used.
- Hero imagery loads from Unsplash with responsive `srcset` sizes.
- Smooth scrolling, reveal-on-scroll animations, and
  `prefers-reduced-motion` support are built in.
