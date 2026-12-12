# Cosmic Engineer — Desi Shofiana Sari, Odoo Developer

Personal portfolio of **Desi Shofiana Sari**, Odoo Developer (Yogyakarta, Indonesia).
A static, full-screen, horizontally navigated site: seven slides instead of one long scrolling page.

Live URL (after deployment): https://debreeze20.github.io/

## Stack

- React 19 + TypeScript (strict)
- Vite
- Tailwind CSS v4 + custom CSS
- Motion (Framer Motion) for transitions
- Three.js for the Home planet only (lazy-loaded on desktop, with a CSS/SVG fallback)
- Lucide React icons
- Self-hosted fonts via Fontsource: Space Grotesk, Inter, JetBrains Mono

No backend, no database, no tracking. Everything is static files in `dist/`.

## Getting started

Requires Node.js 20+ (22 recommended).

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Deploying to GitHub Pages

This project is set up for the special user-site repository **`debreeze20.github.io`**, which is
served from the domain root, so the Vite `base` is `/`.

1. Create a public repository on GitHub named exactly `debreeze20.github.io`.
2. Push this project to its `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/debreeze20/debreeze20.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`:
   checkout → set up Node → `npm ci` → `npm run build` → deploy `dist/` to Pages.
5. After the first run finishes (see the **Actions** tab), the site is live at https://debreeze20.github.io/.

Deploying to a *project* repository instead (for example `github.com/debreeze20/portfolio`)?
Set the base path when building, e.g. add `env: VITE_BASE: /portfolio/` to the Build step,
and update the absolute URLs in `index.html` (canonical, Open Graph).

## Updating content

All text lives in typed data files under `src/data/`; components only handle presentation.

| What you want to change | File |
| --- | --- |
| Name, headline, about text, email, education, resume path | `src/data/profile.ts` |
| Section names and order of the 7 slides | `src/data/sections.ts` |
| Odoo expertise lists and the ERP diagram modules | `src/data/odoo.ts` |
| The six project case studies | `src/data/projects.ts` |
| Jobs and timeline | `src/data/experience.ts` |
| Technical Arsenal categories | `src/data/skills.ts` |
| Beyond Engineering interests and intro | `src/data/interests.ts` |
| SEO / Open Graph tags | `index.html` |

**Resume:** replace `public/resume/Desi-Shofiana-Sari-Resume.pdf` with the new PDF (keep the
same file name, or update `resumeUrl` in `src/data/profile.ts`).

**Adding a project:** add an object to `PROJECTS` in `src/data/projects.ts`. TypeScript will tell
you which fields are missing (see `ProjectCaseStudy` in `src/types/content.ts`). The card and the
full-screen case study are generated automatically.

**Content rules this site follows:** every professional claim comes from the resume; no invented
metrics, skill percentages or outcomes; project diagrams use synthetic states; no employer code,
screenshots or customer data.

## Project structure

```
src/
  App.tsx                 slide track, providers, focus management
  context/                shared navigation + overlay-lock context
  hooks/                  useSectionNavigation (state + History API + keyboard),
                          useSwipe (touch + wheel), useMediaQuery
  data/                   all portfolio content (edit here)
  types/                  content interfaces
  sections/               the 7 slides
  components/
    nav/                  TopNav, SlideControls, OrbitalNav (radial menu)
    effects/              StarField (canvas), Nebula, CursorGlow, IntroLoader, Planet3D
    odoo/                 interactive ERP diagram
    projects/             case-study modal, workflow diagram
    skills/  beyond/      orbit visualizations
    ui/                   Modal, Tabs, SectionHeader, SlideFrame, icons
public/                   favicon, OG image, resume PDF, robots/sitemap
```

## Navigation and accessibility

- **Desktop:** ← / → keys (also PageUp/PageDown, Home/End), mouse wheel or trackpad, the top
  section bar, prev / next buttons, the numbered indicators, or the orbital menu (bottom right).
- **Mobile / tablet:** swipe left or right, or tap the arrows. Long content scrolls vertically
  inside its slide.
- The URL hash tracks the active slide (`#odoo`, `#projects`, …), so back / forward and deep links work.
- Inactive slides are `inert`; focus moves to each slide's heading after navigating.
- Modals trap focus, close with Esc, and disable slide navigation while open.
- Moving between sections is a "warp jump": the current station flies past the camera, stars stretch into
  hyperspace streaks, a portal ring and a destination readout appear, and the next station arrives from the
  distance (going back reverses the flight). See `STATION_VARIANTS` in `src/App.tsx` and
  `src/components/effects/WarpTransit.tsx`.
- `prefers-reduced-motion` turns off the intro, warp jump, parallax and the 3D planet.
