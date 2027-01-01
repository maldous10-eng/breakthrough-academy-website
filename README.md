# Breakthrough Academy website

Marketing site for Breakthrough Academy (also trading as Breakthrough Tutors). Online small-group GCSE Maths for Year 10 and Year 11, plus resits for Year 12 and Year 13.

Live domain: https://breakthrough-academy.co.uk

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

```bash
npm run build
npm run preview
```

## Render static site

- Node version: 22
- Build command: `npm ci && npm run build`
- Publish directory: `dist`

The production build is a plain static folder. `render.yaml` records the same settings.

The public domain also has to keep serving CRM pages that families, tutors and Meta already use, such as `/apply`, `/privacy`, `/tutor-documents` and `/family`. Those paths are rewritten to `https://breakthrough-academy-crm.onrender.com`. The marketing homepage stays on `/`. If the Render dashboard Redirects/Rewrites tab is empty after a deploy, add the same rewrite rules there: this static site is not applied from a Blueprint unless the dashboard is synced.

## Photos

- Hero: Matt pointing, `public/images/matt-pointing-*`
- Meet Matt: Matt with his cockapoo, `public/images/matt-with-dog-*`
- Placeholders still in use: `zahima.svg`, `zahima-thumb.svg`, `family.svg`

## Brand

- Navy `#0B1524`, lime `#C9DB1A`, teal `#1C998E`, logo teal `#1EA79A`, soft white `#E9EDF2`
- Anton for headlines, Poppins for body, Permanent Marker for occasional punchlines
- Never put white text on lime. Use navy on lime, or lime on navy.

## Contact links

- Family Interview: Google Calendar booking link in the page
- WhatsApp: https://wa.me/447555740807
- Email: info@breakthroughtutors.co.uk
- Facebook: https://www.facebook.com/WeAreBreakthroughTutors
