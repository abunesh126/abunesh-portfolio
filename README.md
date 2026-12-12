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

## Where to edit your content
- `src/data/site.ts` — name, role, intro, social links, featured projects, skills/capabilities.
- `public/assets/images/` — add your own portrait and project images.
- `public/assets/profile/profile.webp` — optional portrait for the Home hero; a branded placeholder appears if it is absent.
- `public/assets/Abunesh-RP-Resume.pdf` — add your resume using this exact filename, or change `resumeUrl` in `src/data/site.ts`.
- `src/data/site.ts` — update the `contactSocialLinks` URLs when Instagram, X/Twitter, or YouTube profile links are ready.
- `src/styles/global.css` — colours, typography, layout, responsive styles.

## Contact form setup
Copy `.env.example` to `.env.local` and provide `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS account. The EmailJS template should use the variables `from_name`, `reply_to`, `subject`, and `message`. Restart Vite after changing environment values. Until all three values are configured, the form clearly reports that sending is unavailable.

## Current scope
This first delivery contains the shared foundation and the Home page only. The About, Education, Skills, full Projects, GitHub Activity, and Contact pages/sections are intentionally not filled out yet; we will design and implement those one at a time. The current contact CTA uses an email link. EmailJS form integration will be added when we build the Contact page.

## Important sample content
Some text and links are placeholders. Replace the public email, social links, resume file, and any project wording before deployment. Project descriptions are editable in `src/data/site.ts`.

## Design notes
- Three theme modes: Auto, Dark, and Light. Preference is saved in local storage.
- Reduced-motion preferences are respected.
- The preloader is CSS-based and intentionally brief; it does not load a heavy video.
- No database, trading backend, e-commerce backend, or unnecessary API routes are included.
