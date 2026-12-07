# Portfolio — sasikarandunuge.vercel.app

My personal site: the work, the writing about how it gets made, and a way to get in touch.

**[Open the live site →](https://sasikarandunuge.vercel.app)**

<br />

<img src="./docs/preview-home.jpg" alt="Portfolio — home page" width="100%" />
<img src="./docs/preview-about.jpg" alt="Portfolio — about page" width="100%" />

<br />

## What this is

A single-page React application with a hash router, a light/dark theme, and a
cinematic transition between pages. It is built to feel considered rather than
crowded: real projects with case studies, an honest about page, and a contact
form that actually delivers mail.

- **Case studies** — a full page per project: overview, stack, deliverables,
  screenshots, gallery and Lighthouse scores
- **Archive** — every project, filterable by Website / UI/UX / Graphic Design
- **Theme** — dark and light, remembered across visits
- **Motion** — Lenis smooth scroll, reveal-on-scroll, page-transition curtain,
  a custom cursor, and a preloader that only plays once per session
- **Contact** — a serverless function that validates, rate-limits, escapes and
  emails enquiries through Resend

## Stack

| Layer | Choice |
| :-- | :-- |
| Framework | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 (`@theme` tokens, dark + light) |
| Build | Vite 7 |
| Motion | Lenis, native CSS transitions, IntersectionObserver |
| Icons | Lucide + inline SVG brand marks |
| Email | Vercel serverless function + Resend |

## Running it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build locally
```

## Project layout

```
src/
├─ components/     # one file per page section (Hero, Work, AboutPage, …)
├─ data/site.ts    # every piece of copy and every image URL lives here
├─ lib/            # hooks, Lenis setup, theme, image cache
└─ index.css       # design tokens + the motion primitives
api/
└─ contact.ts      # POST /api/contact — validated, rate-limited, emailed
```

Copy, project entries, the archive and the media map are all in
`src/data/site.ts`. Components stay presentational, so the site can be
reworded without touching JSX.

## Contact form

`api/contact.ts` needs three environment variables on Vercel:

```bash
RESEND_API_KEY=re_...            # from resend.com → API Keys
CONTACT_TO=sasikadiv@gmail.com   # where enquiries land
EMAIL_FROM="Portfolio <hi@yourdomain.com>"
```

Without `EMAIL_FROM` a verified domain, Resend's free plan only delivers to the
address the account was created with.

## Note on deployment

The site is deployed on Vercel. `vercel.json` sets the security headers
(CSP, HSTS, frame-ancestors, permissions policy) and the caching rules for
`/images/*` and `sw.js`.

---

<sub>Built and maintained by [Sasika Randunuge](https://github.com/sasikadiv-cyber) · Kandy, Sri Lanka</sub>
