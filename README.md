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
