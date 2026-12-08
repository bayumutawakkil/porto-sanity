# Portfolio Sanity Studio

Content backend for the **standard** (Next.js) and **creative** (Astro) portfolio sites.

## Develop

```bash
npm run dev
```

Studio runs at `http://localhost:3333`.

## Content model

Shared identity, SEO, social links, resume, and both navs live in **Site settings**.

Section copy is split by surface:

- **Standard home** — hero, about, work, skills, experience, education, contact
- **Creative home** — hero, work, skills, learning strip

Reusable records:

- **Projects** — cards + case study; `Show on` chooses standard, creative, or both
- **Skill categories** — qualitative levels for standard, optional 0–100 score for creative
- **Experience** and **Education**

Singleton IDs: `siteSettings`, `standardHome`, `creativeHome`.
