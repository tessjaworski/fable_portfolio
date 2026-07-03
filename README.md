# tessjaworski — portfolio

One-page portfolio built with Astro 7 + Tailwind v4. Static output, ~15 KB of gzipped HTML+JS, no framework runtime.

## Editing content

All copy lives in `src/data/` — components never hardcode content:

- `site.ts` — name, tagline, links, email, resume path
- `experience.ts` — one object per role (`skills` ids power the cross-highlight filter)
- `projects.ts` — one object per project (`repo: null` renders "coming soon")
- `skills.ts` — the chip vocabulary; add new skill ids here first
- `education.ts`

Design tokens (Sunset Heat palette, Space Grotesk / JetBrains Mono, dark-only) are in `src/styles/global.css`.

## Commands

```sh
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # serve dist/ locally
```

## Deploy

Push to GitHub and import the repo at vercel.com (framework preset: Astro). Every push auto-deploys.

## TODO

- [ ] Drop the final resume PDF at `public/resume.pdf` (the Resume buttons already point there)
- [ ] Add GitHub repo URLs in `src/data/projects.ts`
- [ ] Confirm published email in `src/data/site.ts` (currently ufl.edu)
- [ ] Optional: custom domain, OG image, analytics
