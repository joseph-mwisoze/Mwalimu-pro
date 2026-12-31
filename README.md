# MWALIMU PRO — starter 0.3

A mobile-first Next.js starter for the MWALIMU PRO education platform.

## Structure
- `src/app`: Next.js App Router pages and styles
- `src/lib`: Supabase client helper
- `supabase/schema.sql`: starter database schema

## Setup
1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable/anon key.
3. Run `npm run dev`.

This is a starter, not a finished production app. Authentication, AI services, admin provisioning, document generation, and production security review remain to be implemented. Never expose a Supabase service-role key in browser code or GitHub.
