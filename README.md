# FreshMinds

FreshMinds is a Next.js + Supabase MVP for a students-only freelancing platform aimed at the Indian market.

The product has three core loops:

- recruiters post student-friendly paid briefs
- students browse and apply for those briefs
- skilled students also earn by teaching peers

This build is intentionally demand-first. It uses public marketplace forms and moderation-friendly Supabase tables, so you can validate the idea before adding auth, payments, notifications, or admin tooling.

## What is included

- bold marketing homepage for the concept
- `/jobs` for paid student briefs and applications
- `/teach` for peer teaching offers
- `/talent` for student profiles
- `/hire` for recruiters to post new work
- Supabase-backed server actions for each form
- demo data fallback when Supabase env vars are missing
- SQL schema with RLS policies for a public MVP

## Tech stack

- Next.js App Router
- TypeScript
- Supabase database
- CSS via `app/globals.css`

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Add your Supabase values to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Run the SQL in [001_initial_schema.sql](/Users/kishorekumarr/Documents/NoName/supabase/migrations/001_initial_schema.sql) inside the Supabase SQL editor.

5. Start the app:

```bash
npm run dev
```

## Product notes

- New submissions are stored as `pending` for jobs, teaching offers, and student profiles.
- Browse pages only show `approved` records.
- Without Supabase env vars, the UI shows demo data and disables writes.
- This MVP is public-write by design. Before launch, add rate limiting, moderation UI, CAPTCHA, notifications, and ideally Supabase Auth.

## Suggested next steps

- add an admin dashboard for approving pending submissions
- add recruiter and student auth
- add email notifications for new applications
- add payments for peer teaching sessions
- add search, filters, and saved profiles
