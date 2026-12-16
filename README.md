# VeriDex Website

Marketing site and onboarding flows for VeriDex Solutions, built with Next.js (App Router), React and TypeScript, with a PostgreSQL backend via Prisma.

## Features

- 7 pages: Home, About, Solutions, Industries, Contact, Try Demo, Buy Now
- Motion scenes (vanilla JS engine) and a responsive layout with a mobile menu
- Backend (Next.js Route Handlers + Prisma + PostgreSQL):
  - `POST /api/contact` — contact inquiries
  - `POST /api/demo` — instant / guided demo requests
  - `POST /api/signup` — account creation (scrypt password hashing)
  - `POST /api/orders` — package orders (payment method only; card or bank details are never sent or stored)
- Zod validation, per-IP rate limiting, optional email notifications via Resend

## Getting started

```bash
npm install
cp .env.example .env.local   # set DATABASE_URL (e.g. a free Neon or Supabase database)
npm run db:push              # create the tables
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `RESEND_API_KEY`, `NOTIFY_EMAIL` | no | Email notification on each submission |
| `DB_POOL_MAX` | no | Max DB connections (default 10) |

## Auth, admin and email

- **Buy Now flow**: signup → 6-digit email code → login session (httpOnly JWT cookie) → package → organization → card payment → order. Orders require a verified session. Only card payments are enabled for now; no card numbers are stored or sent to the server (a payment gateway such as Stripe still needs to be integrated).
- **Admin**: `/admin` (password from `ADMIN_PASSWORD`) lists contacts, demo requests, accounts and orders. It is `noindex`.
- **Automatic emails to the user**: contact received, demo requested (sandbox/guided), verification code, welcome after verification and order confirmation (templates in `src/lib/emails.ts`). They are sent only when an email provider is configured.
- **Email**: set either SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, e.g. Gmail App Password) or `RESEND_API_KEY` (needs a verified domain to email other people), plus `EMAIL_FROM`. Without any, in development the verification code is shown on screen and logged.

### Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Supabase Session pooler) |
| `DB_POOL_MAX` | Max DB pool connections (default 5) |
| `AUTH_SECRET` | JWT signing secret (required in production) |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `SMTP_*` or `RESEND_API_KEY`, `EMAIL_FROM`, `NOTIFY_EMAIL` | Email delivery and internal notifications |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for SEO (sitemap, Open Graph, JSON-LD) |

## SEO

Central business info lives in `src/lib/site.ts` (**all values are dummy placeholders — replace before launch**: legal name, address, phone, email, social links, geo, Search Console / Bing verification tokens). Per-page metadata comes from `src/lib/seo.ts`. Also included: `robots.txt`, `sitemap.xml`, web manifest, JSON-LD (Organization, ProfessionalService, WebSite), Open Graph / Twitter images, favicon (`favicon.ico`, `icon.svg`, `apple-icon.png`).
