# TTG Staffing Solutions — Modern Website Template

A production-ready, fully responsive marketing site for **TTG Staffing Solutions**
("Your Caddie in Staffing & Recruiting"), built to replace the legacy Wix site.

All copy is the client's **real content**, extracted from their existing site —
re-platformed onto a modern, high-performance stack with a refreshed, professional
design system.

## ✨ Design system

A complete aesthetic overhaul away from the old green theme:

- **Palette:** sophisticated corporate **navy** (`navy.*`) + slate neutrals on
  clean off-white, with a single warm **gold** accent reserved exclusively for
  CTAs and interactive highlights. All tokens are defined as CSS variables in
  [`app/globals.css`](app/globals.css) and surfaced through
  [`tailwind.config.ts`](tailwind.config.ts).
- **Typography:** **Fraunces** (modern serif) for headings paired with **Inter**
  (sans) for body — loaded via `next/font` with zero layout shift.

## 🛠 Tech stack

| Concern        | Choice                                                         |
| -------------- | ------------------------------------------------------------- |
| Framework      | Next.js 14 (App Router)                                        |
| Language       | TypeScript (strict, `noUncheckedIndexedAccess`)               |
| Styling        | Tailwind CSS + `tailwindcss-animate`                          |
| UI primitives  | shadcn-style components on Radix UI + `lucide-react` icons     |
| Forms          | `react-hook-form` + `zod` (`@hookform/resolvers`)             |
| Notifications  | `sonner` toasts                                               |
| Data layer     | In-memory **ACID-compliant** mock DB + `/api` transaction routes |

## 📄 Pages

| Route             | Description                                                            |
| ----------------- | --------------------------------------------------------------------- |
| `/`               | Hero, How We Work (3 pillars), dual Employer/Job-Seeker CTAs, FAQ      |
| `/about`          | Mission, recruitment philosophy, Industry Expertise grid              |
| `/employers`      | Services, vetting + 4–6 week placement lifecycle, **Request Talent** form |
| `/job-seekers`    | Candidate services, **filterable job board**, multi-step consultation |
| `/contact`        | Office touchpoints + production contact form (`bbarclay@ttgstaffing.com`) |
| `/privacy-policy` | Privacy policies (footer link)                                        |
| `/accessibility`  | Accessibility statement (footer link)                                 |

## 🏛 Architecture notes

- **SOLID / SRP:** UI components are presentation-only. Validation rules live in
  [`lib/validation/schemas.ts`](lib/validation/schemas.ts), site copy in
  [`lib/content.ts`](lib/content.ts), network calls in
  [`lib/api/client.ts`](lib/api/client.ts), and step logic in the headless
  [`useMultiStep`](lib/hooks/use-multi-step.ts) hook. Every component has an
  explicit TypeScript props interface.
- **ACID mock backend:** [`lib/db/mock-db.ts`](lib/db/mock-db.ts) runs each write
  through `runTransaction`, simulating **Atomicity** (staged inserts commit all-or-
  nothing), **Consistency** (invariant failures abort), **Isolation** (a promise-
  chain mutex serializes commits), and **Durability** (snapshot rollback on error).
  API routes return precise status codes: `201` commit, `422` validation,
  `400` malformed body, `500` rollback.
- **Performance:** all imagery uses `next/image` with explicit aspect ratios,
  `sizes`, blur placeholders, and a `priority` LCP hero image; semantic HTML5,
  a skip-to-content link, and ARIA throughout.

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint (next/core-web-vitals)
npm run typecheck  # tsc --noEmit
```

## ▲ Deploy to Vercel (zero-config)

1. Push this directory to a Git repository.
2. In Vercel, **Add New → Project** and import the repo.
3. Framework preset auto-detects **Next.js** — no environment variables or build
   settings are required. Click **Deploy**.

> The mock database is in-memory and resets on cold start — perfect for a client-
> facing trial. Swap [`lib/db/mock-db.ts`](lib/db/mock-db.ts) for a real database
> (e.g. Postgres/Prisma) when moving to production; the API routes and schemas
> stay unchanged.
