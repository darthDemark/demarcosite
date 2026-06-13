# Dangerous Ink

A premium digital music platform for musician **Heron Demarco** — built to feel
less like a website and more like a listening destination. Monochrome, editorial,
mobile-first, with a Spotify-style persistent player that never stops between pages.

## Stack

- **Next.js 15** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** — grayscale design system, condensed display type
- **Supabase / PostgreSQL** — data + storage (graceful mock fallback)
- **Stripe** — donations / tips (graceful when unconfigured)
- **React Query** + **Zustand** (persistent player store)
- **Vercel**-ready

## Features

- Email entry gate → enters a digital album experience
- Persistent bottom music player (play/pause/next/prev/seek/volume/artwork)
- Home centered on the latest project, tracklist, archive, videos, photos
- Project detail pages with credits, tracklist, comments, tip
- Videos index + detail (player, likes, comments, related)
- Editorial photo gallery with category filter + fullscreen modal
- Stripe-powered Support / donation page
- Live sessions page
- Protected admin dashboard: music, videos, photos, comments, subscribers,
  analytics (charts), donations
- Analytics events: plays, completion/skip, views, donations, subscribers, visits

## Getting started

```bash
npm install
cp .env.example .env.local   # all values optional — app boots without them
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> The platform runs fully on bundled mock data when Supabase/Stripe are not
> configured, so it never crashes on missing environment variables.

## Build

```bash
npm run build
```

The build must always pass — see [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md).

## Database

Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL editor to
create all tables (`email_subscribers`, `projects`, `tracks`, `videos`, `photos`,
`comments`, `likes`, `donations`, `analytics_events`, `livestreams`).

## Environment variables

See [`.env.example`](./.env.example). All are optional for boot; features
(Supabase persistence, Stripe checkout, admin password) activate when present.

## Deploy to Vercel

Import the repo, set environment variables (optional), and deploy. `vercel.json`
keeps framework detection only — no rewrites that interfere with the App Router.

## Architecture & future expansion

Clean separation (`lib/data` access layer, typed domain models, API routes,
store) leaves room for merch, paid memberships, exclusive content, fan accounts,
livestream chat, DMs, an AI assistant, and mobile apps.
