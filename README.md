# Abunesh R P — Personal Portfolio (Starter)

A responsive editorial portfolio built with Vite, React, TypeScript and Lenis.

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
- `public/images/Abunesh.jpg` — existing portrait used in the hero, About and social previews.
- `src/assets/profile/logo.svg` — brand logo used in the Navbar, contact card, and Footer.
- `public/resume/Abunesh_RP_20-resume.pdf` — downloadable resume linked from the Navbar.
- `src/styles/global.css` — colours, typography, layout, responsive styles.

## Contact form setup
Copy `.env.example` to `.env.local` and provide `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS account. Configure the same variables in the production build environment. Vite includes these values in the browser build, so use the EmailJS public key and keep private keys and mailbox credentials out of these variables. The EmailJS template should use `from_name`, `reply_to`, `subject`, and `message`. Restart Vite locally or rebuild in production after updating the values. The form explains when delivery is unavailable and disables sending until configured.

## Search and sharing

The homepage is the canonical page because it includes the About and Contact content. The existing `/about` route remains accessible. If the production hostname changes, update the canonical, social metadata and structured data in `index.html`, and the URLs in `public/robots.txt` and `public/sitemap.xml`.

## Current scope
The homepage includes About, Projects and Contact. The dedicated About page (`/about`), project case studies (`/projects/:slug`) and legacy Contact redirect (`/contact`) share the navbar and footer.

Edit `src/data/projects.ts` to replace the five sample entries with real project information. The first five entries marked `featured` appear on the homepage. Set `coverImage` and `imageAlt` together when supplying a cover, and set `src` and `alt` for each supplied case-study screenshot. Fill in `liveUrl`, `githubUrl` or `caseStudy` to show the corresponding action.

Only verified social-profile links are displayed. Add other profiles to `src/data/site.ts` once their URLs have been confirmed.

## Design notes
- The site initially follows the system theme. The light/dark toggle saves the selected theme in local storage.
- Reduced-motion preferences are respected.
- No database, trading backend, e-commerce backend, or unnecessary API routes are included.
