# Abunesh R P — Personal Portfolio (Starter)

A lightweight, responsive portfolio foundation built with Vite, React, TypeScript, Motion, and Lenis.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Tests
```bash
npm test
```

## Where to edit your content
- `src/data/site.ts` — name, role, social links, and contact profiles.
- `src/assets/profile/Abunesh.jpg` — profile photo used in the Home hero.
- `src/assets/profile/logo.svg` — brand logo used in the Navbar, contact card, and Footer.
- `public/resume/Abunesh_RP_20-resume.pdf` — downloadable resume linked from the Navbar.
- `src/data/site.ts` — profile identity and verified social links shown in the Navbar, contact section, and footer.
- `src/styles/global.css` — colours, typography, layout, responsive styles.

## Contact form setup
Copy `.env.example` to `.env.local` and provide `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS account. The EmailJS template should use the variables `from_name`, `reply_to`, `subject`, and `message`. Restart Vite after changing environment values. Until all three values are configured, the form clearly reports that sending is unavailable.

## Current scope
The portfolio has a Home page (`/`), an About page (`/about`) with an introduction and achievement milestones, and a Contact section below the Home hero. The Navbar's Contact link and the legacy `/contact` URL take visitors directly to that section. The Navbar and Footer are shared across the experience.

Only verified social-profile links are displayed. Add other profiles to `src/data/site.ts` once their URLs have been confirmed.

## Design notes
- Three theme modes: Auto, Dark, and Light. Preference is saved in local storage.
- Reduced-motion preferences are respected.
- The preloader is CSS-based and intentionally brief; it does not load a heavy video.
- No database, trading backend, e-commerce backend, or unnecessary API routes are included.
