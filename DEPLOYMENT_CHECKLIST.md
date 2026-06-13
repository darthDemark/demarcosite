# Dangerous Ink — Deployment Checklist

This document is the single source of truth for deploying the **Dangerous Ink**
platform (Heron Demarco) to Vercel. It is maintained continuously: after every
major feature the build must be validated against this list, and the project must
**never** be left in a state where `npm run build` fails.

---

## 0. Golden Rules

- [x] `npm install` succeeds from a clean clone.
- [x] `npm run build` succeeds with **zero** TypeScript, ESLint, or build errors.
- [x] The app boots with **no** environment variables configured (graceful mocks).
- [x] No runtime crash when Supabase / Stripe keys are missing.
- [x] All media rendered through `next/image` (no broken image optimization).
- [x] Branded `not-found`, `error`, and `loading` UI exist.

After **every** major feature:

1. Run `npm run build`.
2. Fix all build failures.
3. Verify routes exist.
4. Verify imports exist.
5. Verify Vercel compatibility.

---

## 1. Tech Stack Compatibility

| Requirement        | Status | Notes                                            |
| ------------------ | ------ | ------------------------------------------------ |
| Next.js 15         | ✓      | App Router only                                  |
| TypeScript (strict)| ✓      | `strict: true` in `tsconfig.json`                |
| Tailwind CSS       | ✓      | Monochrome design tokens                         |
| Supabase           | ✓      | Lazy client, gracefully degrades to mock data    |
| PostgreSQL         | ✓      | Schema in `supabase/schema.sql`                  |
| Stripe             | ✓      | Checkout sessions + webhook, degrades gracefully |
| React Query        | ✓      | `@tanstack/react-query` provider                 |
| Zustand            | ✓      | Persistent music player store                    |
| Vercel             | ✓      | No custom rewrites that fight App Router         |

---

## 2. Required Route Structure

```
app/
├── layout.tsx          ✓ root layout (required)
├── page.tsx            ✓ home (required)
├── not-found.tsx       ✓ branded 404
├── error.tsx           ✓ branded error boundary
├── loading.tsx         ✓ branded loading
├── music/page.tsx      ✓ discography
├── music/[slug]/page.tsx ✓ project detail
├── videos/page.tsx     ✓ video index
├── videos/[id]/page.tsx  ✓ video detail
├── photos/page.tsx     ✓ photo gallery
├── support/page.tsx    ✓ donations (Stripe)
├── live/page.tsx       ✓ livestream
└── admin/page.tsx      ✓ protected dashboard
```

- [x] `app/page.tsx` exists.
- [x] `app/layout.tsx` exists.
- [x] Every route exports a valid default component.
- [x] No route returns `undefined`.
- [x] No missing pages.

---

## 3. Environment Variables

Defined in `.env.example`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=
ADMIN_PASSWORD=
```

- [x] App reads env via a single typed `lib/env.ts` helper.
- [x] Missing values never throw at import time.
- [x] Features that need keys show a friendly "not configured" state.

---

## 4. Vercel Configuration

- [x] `vercel.json` minimal (framework detection only, no interfering rewrites).
- [x] `export const dynamic = "force-dynamic"` used only where required
      (admin, API-backed pages). Static pages stay static.
- [x] `next.config.ts` allows remote image hosts used by mock/Supabase media.

---

## 5. Production Validation (manual smoke test)

- [x] Home page loads (`/`) — 200
- [x] Music page loads (`/music`) — 200
- [x] Project page loads (`/music/[slug]`) — 200
- [x] Videos page loads (`/videos`) — 200
- [x] Video detail loads (`/videos/[id]`) — 200
- [x] Photos page loads (`/photos`) — 200
- [x] Support page loads (`/support`) — 200
- [x] Live page loads (`/live`) — 200
- [x] Admin page loads (`/admin`) — 200
- [x] Build succeeds (`npm run build`)
- [x] No 404 on root URL (unknown routes correctly render branded 404)

> Verified locally against `next start` with **no** environment variables set:
> all routes returned 200, API routes degraded gracefully (checkout → 503
> "not configured"), and unknown paths returned the branded 404.

> Checkboxes in section 5 are verified at deploy time on Vercel. Build-time
> validation (sections 0–4) is enforced locally before every commit.

---

## 6. Database

Schema lives in `supabase/schema.sql` and creates:

`email_subscribers`, `projects`, `tracks`, `videos`, `photos`, `comments`,
`likes`, `donations`, `analytics_events`, `livestreams`.

Run it in the Supabase SQL editor. The app works without it (mock data fallback),
so deployment is never blocked on the database.
