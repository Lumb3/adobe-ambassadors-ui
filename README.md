# U of U Adobe Ambassadors

This project uses React with JavaScript and Vite. Use Node.js 20.19+ on the 20.x line or 22.12+.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with Oxlint. |
| `npm run build` | Write the production site to `dist/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |

`index.html` is Vite’s HTML entry point. `src/main.jsx` mounts React and `src/App.jsx` assembles the site’s sections. The application, promotion, and feedback links go to the forms listed in the project brief.

The schedule loads from Supabase's `public.events` table. The list and calendar display dates and times in Mountain Time. Events move to **Past events** when their `starts_at` time is reached.

The executive board loads from Supabase's `public.board_members` table in ascending ID order. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for the Vite build. Anonymous visitors need a `SELECT` grant and an RLS policy that allows them to read the roster. Add each member's name, role, major, and public portrait URL in `photo_url`. The site shows initials if the portrait fails to load. When both Supabase settings are omitted, the site uses the `sampleBoard` array in `src/siteData.js`.

Add posts to `src/blogData.js` in newest-first order. Each post needs a unique `slug`, title, category, date in `YYYY-MM-DD` format, summary, and body paragraphs. The first post leads the homepage list, the next three appear beside it on wider screens, and earlier posts continue below. An optional cover image needs descriptive alt text and its native dimensions. Post links open a separate reading page at `/?post=your-post-slug`.

## Supabase tests

Run `npm test` with the existing `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` settings. The API tests expect at least one row visible to anonymous visitors and no anonymous write grants in each of `blogs`, `events`, and `board_members`. The Storage tests expect anonymous listings to be empty and at least one board member to link to a portrait in the public `board-photos` bucket.

Run just the table read checks with `npm test -- "tests/RLS tests/select.test.ts"`.

To check actual RLS activation, column defaults, and database constraints, run the SQL suite with a PostgreSQL connection that can switch to `anon`. It tests constraints on temporary copies of the three tables and rolls back the transaction.

```sh
psql -X "$SUPABASE_TEST_DATABASE_URL" -f "tests/RLS tests/schema.sql"
```

To run the Storage write checks, export `SUPABASE_TEST_URL`, `SUPABASE_TEST_PUBLISHABLE_KEY`, and `SUPABASE_TEST_SECRET_KEY` for a separate Supabase test project with the same policies and a public `board-photos` bucket that accepts PNG files. The suite seeds uniquely named objects and cleans them up with the server-only secret key. It skips when the test project settings are absent.

```sh
npm test -- "tests/Bucket & Object tests/storage-write.test.ts"
```

## Hero photography

The Photoshop artwork combines two public-domain Utah landscapes. The Lightroom artwork uses a public-domain fall photograph.

- Delicate Arch at sunset by Abastias. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SunsetDelicateArch.JPG)
- The Milky Way over Buck Canyon by Rhodes Smartt, National Park Service. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Buck_Canyon_Milky_Way_(51395812634).jpg)
- Fall colors at Box Creek by John Zapell, U.S. Forest Service. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fall_colors_at_Box_Creek_(11737646204).jpg)
