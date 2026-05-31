# Shubhrajyoti Sarkar — Urban &amp; Regional Planning Portfolio

A premium, minimal, academic-professional portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Every piece of content is drawn from Shubhrajyoti Sarkar's CV, studio work, NOSPlan competition projects, internships, and reports.

---

## 1. Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, React Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 (custom cartographic palette + design tokens) |
| Animation | Framer Motion (scroll reveals, staggered hero, reduced-motion safe) |
| Icons | lucide-react |
| Fonts | Fraunces (serif display), Hanken Grotesk (sans body), JetBrains Mono (labels) via `next/font` |
| SEO | Metadata API, dynamic `sitemap.xml`, `robots.txt`, Open Graph + Twitter cards |

---

## 2. Getting started (local)

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# open http://localhost:3000

# 3. Production build (optional, to verify)
npm run build
npm run start
```

> **Note on fonts:** `next/font/google` downloads the three typefaces at build time. The build needs outbound access to `fonts.googleapis.com` / `fonts.gstatic.com`. On Vercel and normal machines this is automatic. In a locked-down network you may need to allow those domains.

---

## 3. Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, Navbar, Footer
│   ├── page.tsx                # Homepage (composes all sections)
│   ├── globals.css             # Design tokens + component/utility classes
│   ├── not-found.tsx           # Custom 404
│   ├── sitemap.ts              # Dynamic sitemap (all routes + project slugs)
│   ├── robots.ts               # robots.txt
│   ├── about/page.tsx          # Story, education, experience, interests, goals
│   ├── projects/
│   │   ├── page.tsx            # Filterable project index
│   │   └── [slug]/page.tsx     # Full case-study template (SSG)
│   ├── resume/page.tsx         # Interactive résumé + download/print
│   └── contact/page.tsx        # Contact form + direct channels
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── sections/               # Hero, Intro, FeaturedProjects, Skills, Achievements, CTA, ProjectsExplorer
│   ├── ui/                     # Reveal, SectionHeading, ProjectCard, PageHeader, ResumeActions
│   └── visuals/                # ProjectVisual — 9 bespoke SVG motifs
├── content/
│   ├── profile.ts              # Single source of truth: bio, education, experience, skills, achievements
│   └── projects.ts             # All 9 projects with full case-study fields
└── lib/
    └── utils.ts                # cn() class helper
public/
└── files/
    └── Shubhrajyoti_Sarkar_CV.pdf   # Downloadable CV
```

---

## 4. Editing content

All copy lives in **`src/content/`** — you never need to touch components to update text.

- **`profile.ts`** — name, contact, summary, education, experience, skill groups, achievements, headline metrics.
- **`projects.ts`** — add or edit a project object (overview, context, objectives, methodology, analysis, outcomes, tools, skills, metrics). New projects automatically appear on the index, generate their own page, and join the sitemap.

To replace the CV, drop a new file at `public/files/Shubhrajyoti_Sarkar_CV.pdf` (or update `profile.cvPath`).

---

## 5. Deploy to Vercel (recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Framework preset auto-detects **Next.js**. No environment variables are required.
4. Click **Deploy**. Vercel builds and serves it on a `*.vercel.app` URL.
5. (Optional) Add a custom domain and update the `SITE` constant in `layout.tsx`, `sitemap.ts`, and `robots.ts`.

### Alternative: Netlify
Use the official Next.js adapter — build command `npm run build`, the adapter handles the rest.

---

## 6. Accessibility &amp; performance notes

- Respects `prefers-reduced-motion` (animations collapse to instant).
- Semantic headings, keyboard-navigable nav and forms, visible focus states.
- Fully static output (SSG) — fast first load, all pages prerendered.
- Responsive from 320px upward.

---

*Built as a bespoke portfolio — not a template.*
