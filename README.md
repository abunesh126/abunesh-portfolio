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

Use a fixed recipient and the authenticated Gmail sender in the EmailJS dashboard. Set Reply-To to `{{reply_to}}` and use escaped template variables in the message body. The form includes a honeypot and a 10-second browser SDK throttle. If your EmailJS plan supports origin restrictions, allow only the local origin used for testing and the approved production origin.

## Search and sharing

The homepage is the canonical page because it includes the About and Contact content. The existing `/about` route remains accessible. If the production hostname changes, update the canonical, social metadata and structured data in `index.html`, and the URLs in `public/robots.txt` and `public/sitemap.xml`.

## Current scope
The homepage scrolls through Home, About, Education, Projects, GitHub Contributions, Contact and the footer. The dedicated About page (`/about`) and project case studies (`/projects/:slug`) share the navbar and footer. The old `/background` and `/education` URLs redirect to `/#education`, and `/contact` redirects to `/#contact`.

### GitHub Contributions

Put `GITHUB_USERNAME=abunesh126` and `GITHUB_TOKEN` in the ignored `.env.local` file. Use a credential limited to public information. For a fine-grained token, select public repositories only with read-only public metadata access. The handler rejects classic tokens granted `repo`, `read:user` or `user` because those scopes can broaden visibility. Keep the token out of `VITE_` variables, frontend files and Git.

`npm run dev` and `npm run preview` both serve `GET /api/github?year=2026` through the same handler as the Vercel function. Restart the server after changing the environment. For an approved Vercel deployment, enter both variables in the server-side project environment and deploy a fresh build.

Calendar totals, commit and issue contributions, and repositories with commit contributions cover the selected UTC calendar year through the date shown. Pull requests count public PRs opened by the account in that period. The current streak allows yesterday as the last active day if today is still empty. For earlier years, the ending streak is calculated at the end of the displayed period. The trend shows the last 30 reported days in the selected period.

Repository counts, stars and language shares use owned public repositories and exclude forks. Each language share is its byte count across those repositories divided by the sum of language bytes. The five most recent available public events are independent of the selected year. GitHub's Events API can omit older events or show new activity after a delay. Successful responses are cached for about one hour, and unavailable responses display a retry state.

Edit `src/data/projects.ts` to replace the five sample entries with real project information. The first five entries marked `featured` appear on the homepage. Set `coverImage` and `imageAlt` together when supplying a cover, and set `src` and `alt` for each supplied case-study screenshot. Fill in `liveUrl`, `githubUrl` or `caseStudy` to show the corresponding action.

### Education section sample content

- Edit `src/data/education.ts` in reverse chronological order. The first entry uses the lead layout. Supply `photo: { src, alt }` when an institution picture is available.
- Edit `src/data/skills.ts` to change the technologies, categories and learning summaries. Technology marks are served locally from `public/background/logos`. Devicon provides the artwork except for Qdrant, which uses Simple Icons. Their notices are included alongside the SVGs. Add an optional array of related project slugs as the final value in a skill entry to link existing case studies.
- Edit `src/data/certificates.ts` to replace the sample credentials. Set `document` to an image or PDF asset and supply an optional `thumbnail` for a PDF. Set a real `verificationUrl` to show the verification action. Up to four featured entries appear initially, with all entries available through the expandable gallery.
- Place local media in `public/background` and reference it with `/background/filename`. Replace the introduction and set `sample` to `false` in `src/data/background.ts` once all information has been verified.

Only verified social-profile links are displayed. Add other profiles to `src/data/site.ts` once their URLs have been confirmed.

## Design notes
- The site initially follows the system theme. The light/dark toggle saves the selected theme in local storage.
- Reduced-motion preferences are respected.
- No database, trading backend, e-commerce backend, or unnecessary API routes are included.
