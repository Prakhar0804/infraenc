# InfraEnc Website

Marketing site, intake workflow, MDX insights blog, and lightweight lead admin for **InfraEnc** — a read-only cloud infrastructure audit agency.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Database:** Prisma ORM (`sqlite` locally in `prisma/dev.db`; `postgresql` via Neon/Supabase in production)
- **Forms & Spam Protection:** React Hook Form, Zod, Cloudflare Turnstile, honeypot field, IP rate limiting
- **Email:** Nodemailer (Zoho Mail SMTP via environment variables) with sender auto-reply
- **Insights / Blog:** Local MDX files in `content/insights/` with reading time, tag filtering, and RSS (`/insights/rss.xml` and `/rss.xml`)
- **OG Images & SEO:** `next/og`, `sitemap.ts`, `robots.ts`, JSON-LD (`Organization`, `Service`, `FAQPage`)

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution is restricted, use `npm.cmd install`.)*

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and review the values:
   - `DATABASE_URL="file:./dev.db"` (local SQLite)
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` (Cloudflare test keys are pre-filled in `.env.example` for local testing)
   - `ADMIN_PASSWORD` & `ADMIN_SESSION_SECRET`

3. **Generate Prisma client and push database schema:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Editing Content & Feature Flags

All brand copy, packages, FAQs, founder profiles, and honesty flags live in **`content/site.config.ts`**:

- `features.showTestimonials` (`false` by default)
- `features.showClientLogos` (`false` by default)
- `features.showCaseStudies` (`false` by default)
- `features.showTeamPhotos` (`false` by default)
- `features.showPrices` (`false` by default — shows *"Fixed price, quoted within 24 hours"*)
- `features.enableAnalytics` (`false` by default — loads Plausible or Umami only when `true` and env vars are set)

Sample report data lives in **`content/sample-report.data.ts`**.  
Blog posts live in **`content/insights/*.mdx`** with frontmatter:
```yaml
---
title: "Post title"
description: "Short summary"
publishedAt: "2026-12-01"
author: "InfraEnc Engineering"
tags: ["cost", "aws"]
---
```

---

## Environment Variables

See `.env.example` for the full list:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLite path locally or PostgreSQL connection string in production |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://...`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email displayed in header/footer/legal pages |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO` | Zoho Mail SMTP credentials for lead alerts & auto-replies |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile keys |
| `NEXT_PUBLIC_BOOKING_URL` | Cal.com or Calendly scheduling URL embedded on `/contact` |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` (+ Plausible/Umami vars) | Optional privacy-friendly analytics (`plausible` or `umami`) |
| `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` | Credentials & HMAC secret for `/admin` |

---

## Deploying to Production (Vercel + Neon / Supabase)

1. Provision a PostgreSQL database on **Neon** or **Supabase**.
2. In `prisma/schema.prisma`, update the datasource provider from `sqlite` to `postgresql`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Generate and apply migrations against your production Postgres database:
   ```bash
   npx prisma migrate dev --name init
   ```
   *(Or `npx prisma db push` / `npx prisma migrate deploy` in CI.)*
4. Set all production environment variables in **Vercel Project Settings** (including real Cloudflare Turnstile keys, Zoho SMTP credentials, `NEXT_PUBLIC_SITE_URL`, and strong `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET`).
5. Deploy via Vercel (`vercel --prod` or Git integration).

