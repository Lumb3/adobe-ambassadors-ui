# Adobe Student Ambassadors UI

React + TypeScript + Vite. Events are the only database-backed homepage content.
All other sections contain static content and ordinary `href` links.

## Supabase setup

1. If you do not already have an `events` table, run
   [`supabase/events.sql`](supabase/events.sql) in **Supabase → SQL Editor**.
   It creates the eight-column table and enables public read-only access.
   If your table already matches these columns, only the permissions and RLS
   statements are needed. This script does not migrate the previous UUID-based
   schema; `id` must be `text` to accept values such as `express-your-ideas`.
2. Optionally run [`supabase/seed.sql`](supabase/seed.sql). It uses your example
   INSERT format and values, with `ON CONFLICT (id) DO NOTHING` so repeat runs
   leave existing rows unchanged. These are sample events, not real activities.
   Their dates are November 5, 12, and 19, 2026; past events no longer appear
   in the homepage's upcoming list.
3. Configure `.env.local` using [`.env.example`](.env.example):

   ```dotenv
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
   ```

   This app uses Vite: the names must start with `VITE_`. Supabase's Next.js
   examples use `NEXT_PUBLIC_`, which Vite does not expose to the browser.

   Find these values in your Supabase project's **Connect** dialog. Use only
   the publishable key in the frontend. Never put an `sb_secret_` key,
   `service_role` key, or database password in a `VITE_` variable.
4. Run `npm install` if needed, then `npm run dev`. Restart Vite after changing
   environment variables. Configure these same variables on your frontend host
   before building and deploying.

The Supabase Data API must be enabled for the `public` schema. On connection
errors, check the browser's Network panel for `/rest/v1/events`: confirm the
project URL/key, eight selected columns, SELECT permission, and RLS policy.
Errors show a retry message; an empty result shows an empty-events message.

## The events table

| Column | Purpose |
| --- | --- |
| `id` (`text`, primary key) | Your unique ID, e.g. `express-your-ideas`; links use `/events/:id` |
| `title` | Event title |
| `starts_at` (`timestamptz`) | Start date and time |
| `ends_at` (`timestamptz`) | End date and time, after the start |
| `location` | Visible building/room or online-event label |
| `is_online` (`boolean`) | Online/in-person badge and location icon |
| `description` | Event description |
| `created_at` (`timestamptz`) | Creation timestamp, defaulting to `now()` |

Add or edit rows in **Supabase → Table Editor → events** or with SQL using
these eight columns. No additional content or design columns are required.

Every row is publicly readable. The browser has SELECT permission only; it
cannot insert, update, delete, or truncate events. Do not store private notes
or attendee information in this table. There is no draft/publication flag.

The homepage reads up to three events whose `ends_at` is still in the future,
ordered by `starts_at`, then `id`. An event in progress stays visible until it
ends. Dates display in Utah time (`America/Denver`), including daylight saving
changes. Refresh the page after editing rows to fetch the latest events.

## Frontend visuals

`EventsSection.tsx` selects colors from the existing peach, lilac, and green
palette using the event ID. A given ID keeps its color across renders and
refreshes. Illustrations stay in `public/images`: meetup/coffee titles use the
collaboration illustration, challenge titles use the project brief, and other
events use the workshop illustration. The badge uses `is_online`, rather than
requiring a category column. No design values are requested from Supabase.

`home.data.ts` contains only the event type, database query, and Utah date
formatting. Resources and other homepage sections remain static. Event-detail
pages and other internal link destinations are separate from this homepage.

## Checks

```sh
npm run build
npm run lint
```
