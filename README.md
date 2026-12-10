# Tailal.mn — news portal starter

A Mongolian news portal starter inspired by common editorial portal patterns. It includes a responsive homepage, article pages, category pages, a Supabase-backed editorial dashboard, and PostgreSQL schema/RLS policies.

## Run locally
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon key.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Create an Auth user in Supabase, then add its profile row with role `admin`:
   `insert into public.profiles (id, role) values ('AUTH_USER_UUID', 'admin');`
6. `npm run dev` and open http://localhost:3000.

## Included
- Public homepage with feature stories, breaking-news rail, category cards, and video section.
- Article detail pages and category pages.
- `/admin` editor login, draft creation, article listing, and publishing.
- Supabase Auth + PostgreSQL + row-level security.

## Before production
- Configure a real domain, HTTPS, Supabase project, database backups, and image storage.
- Add upload UI backed by Supabase Storage or Cloudinary; current form accepts an image URL.
- Add editorial workflow, audit log, pagination, rich-text editor, social sharing, sitemap, robots, analytics, and moderation.
- Create admin users only through a trusted server/admin workflow. Do not expose a Supabase service-role key in the browser.
- Replace sample content and Unsplash demo images with licensed editorial assets. Verify all facts before publishing.

The search page currently searches the included demo dataset in-browser. For production, connect it to Supabase full-text search and add server-side pagination.
