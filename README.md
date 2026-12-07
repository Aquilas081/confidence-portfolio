# Confidence Okwelle — Portfolio

A premium, production-ready personal portfolio positioning Confidence Okwelle at
the intersection of **Law, Data and Artificial Intelligence**.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion**,
with a design system of its own rather than a template.

---

## Quick start

```bash
npm install
cp .env.example .env.local     # optional — the site runs fully without it
npm run dev                    # http://localhost:3000
```

```bash
npm run build && npm start     # production
npm run typecheck              # strict TypeScript
```

Node 20+ recommended (developed on Node 22).

---

## What is included

| Route | Description |
| --- | --- |
| `/` | Full one-page experience: hero, marquee, about, expertise, projects, experience, education, services, writing, contact |
| `/projects` | Project archive grouped by **status** (in development / concept / completed) |
| `/projects/[slug]` | Case-study page: overview, problem, approach, features (implemented vs planned), architecture schematic, links, progress |
| `/blog` | Article index with a featured piece and an archive |
| `/blog/[slug]` | Article pages rendered from Markdown, with share link, author card, prev/next |
| `/api/contact` | Validated, rate-limited contact endpoint (Resend or webhook, with a dev fallback) |
| `/api/cv` | **Generates a real 2-page PDF CV** from `src/content/cv.ts` |
| `/opengraph-image` | 1200×630 social sharing card, generated at build time |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO + PWA plumbing |

Everything is server-rendered/static where it can be, so pages arrive fast and
indexable. Interactive pieces are small client islands.

---

## Where to change content

**All copy lives in `src/content/`. No component needs editing to update the site.**

| File | Controls |
| --- | --- |
| `site.ts` | Name, tagline, email, socials, canonical URL, navigation, portrait path |
| `about.ts` | Hero headline/summary/metrics, biography, principles, "currently learning" |
| `skills.ts` | Skill categories, skills, levels (1–5), notes |
| `projects.ts` | Every project, its status, features, links, media, progress |
| `experience.ts` | Experience timeline, education, certifications library |
| `services.ts` | Service offerings and their availability |
| `posts.ts` | Blog articles (Markdown bodies) and categories |
| `cv.ts` | Everything the downloadable PDF contains |

### Add a skill

```ts
// src/content/skills.ts
{ name: "Docker", level: 2, note: "Images, compose, local pipelines", context: "Learning" }
```

`level` is deliberately words, not numbers, in the UI:
`1 Exploring · 2 Learning · 3 Working knowledge · 4 Applied · 5 Advanced`.
No skill is ever displayed as a percentage or a fake proficiency bar without a
stated label.

### Add a project

```ts
// src/content/projects.ts
{
  slug: "my-new-project",              // → /projects/my-new-project
  title: "My New Project",
  subtitle: "One line on what it does",
  status: "in-development",            // "completed" | "in-development" | "concept"
  categories: ["Software Development"],
  year: "2026",
  overview: "…", problem: "…", approach: "…",
  technologies: ["Python", "FastAPI"],
  features: [{ title: "…", body: "…", planned: true }],
  links: { repo: "https://github.com/…", live: null },
  progress: 40,
}
```

If `links.repo` is `null` the UI shows a **"repository not published yet"** state
instead of a dead link. Nothing is ever presented as finished unless `status`
says so.

### Add a screenshot

1. Put the image in `public/projects/<slug>/`.
2. Add it to the project's `media` array (`src`, `alt`, `caption`).
3. Cards and the case-study page use `next/image` automatically.

Until you do, the card shows a generated **architecture schematic labelled
"schematic — not a screenshot"** — never a fake product shot.

### Rename / reorder sections

`src/content/site.ts` → `navItems`. The desktop rail, mobile sheet, ⌘K palette,
footer and 404 page all read from it.

### Add your portrait

Place `portrait.jpg` in `public/profile/` and set in `src/content/site.ts`:

```ts
portrait: "/profile/portrait.jpg",
```

Until then the site shows the editorial **CO monogram plate** — an intentional
graphic, not a broken image placeholder.

---

## Contact form

`/api/contact` validates with the same Zod schema as the client
(`src/lib/contact-schema.ts`), checks a honeypot field and a minimum time to
submit, and rate-limits to 5 submissions per IP per 10 minutes.

Delivery, in order of preference:

1. **Resend** — set `RESEND_API_KEY` (and optionally `CONTACT_FROM_EMAIL`).
2. **Webhook** — set `CONTACT_WEBHOOK_URL` (Slack, Discord, Zapier, Make, n8n…).
3. **Nothing configured** — the message is validated, logged server-side, and the
   form *tells the visitor the truth*: email delivery is not configured yet.

Security notes: server-side schema validation, HTML escaping, header
sanitisation, no credentials in the client, `security` headers in
`next.config.ts`. Rate limiting is in-memory; for a multi-instance deployment
swap `checkRateLimit` in `src/lib/rate-limit.ts` for Upstash Redis — the
interface is already isolated.

---

## Design system

- **Palette**: near-black navy (`#04060d`), white type, electric blue
  (`#4c7dff`) and violet (`#8b5cf6`) accents, a single teal signal colour for
  "available / verified".
- **Type**: self-hosted Inter (variable), Instrument Serif for the italic accent
  words, JetBrains Mono for labels and metadata. No third-party font requests,
  no layout shift.
- **Depth**: one CSS aurora in the hero, hairline borders, sparing
  glassmorphism, generated schematics instead of stock imagery.
- **Motion**: IntersectionObserver reveals (CSS, ~0 runtime cost), Framer Motion
  only for layout transitions, the command palette and the mobile sheet. Every
  animation collapses under `prefers-reduced-motion`.

### Accessibility

Skip link, real landmarks, one `h1` per page, visible focus rings, labelled
form fields with `aria-invalid` / `aria-describedby`, `aria-pressed` toggles,
`aria-hidden` on decorative marquees, keyboard-operable palette (⌘/Ctrl+K,
Esc) and mobile menu (Esc closes, scroll locks).

### Performance

Static rendering, self-hosted subset fonts, `next/image` for user media,
`optimizePackageImports` for icon/motion trees, no animation libraries loaded
for scroll effects, no external scripts.

---

## Deployment

Any Node host works (Vercel is the path of least resistance).

1. Set `NEXT_PUBLIC_SITE_URL` to the final domain (used for canonical URLs,
   sitemap, Open Graph and JSON-LD).
2. Add `RESEND_API_KEY` **or** `CONTACT_WEBHOOK_URL` for the contact form.
3. Deploy. `sitemap.xml`, `robots.txt` and the OG image are generated
   automatically.

---

## Honesty in the content

This portfolio is deliberately explicit about what is real:

- Projects carry a **status** (concept / in development / completed) and a
  self-assessed build progress.
- Features are marked **Implemented** or **Planned** individually.
- Experience entries that still need verification show a *details confirming*
  chip; no titles, dates or achievements are invented.
- Skills are labelled by level rather than given invented proficiency scores.
- Services are split into **Available now** (established legal practice) and
  **Developing capability** (technical work).
- The CV PDF states that dates are indicative pending verification.

Keep that discipline when updating: it is what makes the site credible to
recruiters, researchers and clients.

---

© Confidence Okwelle. Content and photography are personal; the code is yours to
maintain.
