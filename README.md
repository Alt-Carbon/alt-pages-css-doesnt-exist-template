# alt-pages-css-doesnt-exist-template

A personal website in the browser's own defaults: no stylesheet, no web fonts, no colours of its own. Times, blue and purple links, bullets and rules, the way an academic homepage looked in 1996 and still reads today. Made for people whose work does the talking.

The whole site is one page, top to bottom: your name and photo, Contact (where you are, your email, your links, one per line), About, Work, Research (title, authors with your name in bold, where and when, then links like `pdf | code`), Writing, Reading, Now, your own pages under Other, and the day it was last updated. A part you switch off, or leave empty, isn't there. Each essay and each of your pages has its own plain page with a link back.

It shares its content files, editor, Worker, reading sync and posts sync with the other Alt Pages templates (Minimal, Lab Diary, Desktop, Cork board, Windows XP), so you can switch looks and keep your words.

## Styles

There are none, on purpose. The only stylesheet a page loads is `/custom.css`, built from your own `content/custom.css`, which starts empty. If you want something (a narrower column, say), add it there or under Change the look in the editor; template updates never touch it.

The one script (`src/scripts/live.ts`) adds what changes without a rebuild, as plain list items: posts from Medium or Substack, and your Goodreads shelf. Without JavaScript, the rest of the page is all there.

## Edit it

Open `/admin` on your site and sign in with GitHub. The editor groups the fields by section of the page: Name and contact, About, Research, Writing, Reading, Now, and Your pages. Saving commits to this repository, and Cloudflare publishes it about two minutes later.

## Search engines and previews

- A 1200×630 preview card for the home page and each essay under `/og/`, a favicon and an Apple touch icon (`src/lib/cards.ts`).
- `/rss.xml` (full text), `/sitemap.xml` and `/robots.txt`.

The site's address isn't known at build time, so these carry `https://__origin__` and the Worker replaces it with the address the visitor used. Set Advanced → Site address in the editor only if previews show the wrong address.

## Reading sync

`src/worker/` is the site's Worker, shared with the other templates. It reads the public Goodreads shelves named in `content/site.json` on a schedule, keeps them in KV, and serves them at `/reading/view.json` with covers under `/reading/covers/`. With no profile set, the sample shelf in `public/reading/view.json` is served. The Reading section's list (what you're reading now, then your ten latest books) is filled in by the page's one script from that JSON, so books change without a rebuild.

## Posts from Medium and Substack

Set a Medium handle or address and a Substack address in the editor (Writing → Elsewhere), and the Worker reads their public RSS feeds (`medium.com/feed/@handle`, `<name>.substack.com/feed`) every 12 hours, keeps the newest posts in KV, and serves them at `/writing/elsewhere.json` (`src/worker/core/posts.js` parses, `posts-store.js` runs a sync, `posts-object.js` is the Durable Object with the alarm; all shared with the Sidebar template). The newest posts join the Writing list in the browser, by date, each saying where it lives and linking to the post there. A feed that fails keeps its last good posts. Medium shares its 10 newest stories and Substack its 20 newest posts, so older pieces still need an entry under Writing with "Published elsewhere" set; those say where they live too. Posts to leave out are listed under Writing → Elsewhere → Posts to leave out. With nothing set, the sample posts in `public/writing/elsewhere.json` are served, regenerated with `npm run sample:posts`. `GET /writing/elsewhere/status` reports the last run; `POST /writing/elsewhere/sync` asks for one now.

## Signing in without the company

The editor signs in with GitHub, which needs a small server to turn a login code into a token. By default that is the company's sign-in service (Advanced → Sign-in service). Turn on Advanced → **Sign in through this site** and the site's own Worker is that server instead (`src/worker/auth.js`): publish, open `/auth/setup` on your site, and press the button. GitHub creates a private GitHub App on your account through its app manifest flow, sends the app's keys back to your Worker, which keeps them in its KV namespace, and then asks you to install the app on this repository. From then on `/admin` signs in through your own site, and nothing about it depends on anyone else. Only the owner of the repository named in the editor's config can complete setup, and a token is only ever handed to this site's own origin. If sign-in stops working, open `/auth/setup` again and create a new app.

## Layout

| Path | What |
| --- | --- |
| `src/pages/index.astro` | The home page: every section, in order |
| `src/pages/writing/[slug].astro`, `src/pages/[page].astro` | An essay, and one of your pages, each on its own page |
| `src/layouts/Plain.astro` | The head (title, description, previews, structured data) and an empty body |
| `src/scripts/live.ts`, `src/scripts/posts.ts` | The one script: synced posts and the shelf |
| `src/pages/` (the rest) | 404, and the generated `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/favicon.svg`, `/apple-touch-icon.png`, `/og/*.png` |
| `src/lib/` | Content schemas, the loader, the preview-card renderer |
| `src/worker/` | Sign-in, the reading and posts sync, weekly updates, address stamping |
| `test/` | Parser and sync tests |

## Credits

The look is the browser's. Preview cards use Geist and EB Garamond (OFL), at build time only.
