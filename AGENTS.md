# AGENTS.md

This repository is one person's website, made from the Alt Pages **CSS doesn't exist** template: one page in the browser's own default styles, with no stylesheet of its own. It is an Astro site served by a Cloudflare Worker, and Cloudflare builds and publishes it about two minutes after anything is pushed to `main`.

The owner is probably not a developer. Explain what you are about to change in plain words, change one thing at a time, show them the result, and ask before anything on the "ask first" list below.

## The rule that matters most: updates replace the code

Once a week (and whenever the owner presses Site updates → Update now in the editor), the site's Worker copies the latest version of the template into this repository as one commit. That replaces every file **except**:

- `content/`: the words, settings and the owner's own styles
- `public/media/`: photos and files
- `.github/`

(`wrangler.jsonc`, `package.json` and `package-lock.json` are merged, so the site keeps its own name and storage.)

So a change anywhere else, such as `src/`, `public/` or `scripts/`, is undone at the next update.

## Where each kind of change goes

| The owner wants | Change | Survives updates |
|---|---|---|
| Colours, fonts, sizes, spacing, hiding something | `content/custom.css` | Yes |
| Words, links, photos | `content/*.json`, `content/writing/*.md`, or the editor at `/admin` | Yes |
| Hiding a page | its `"show": false` (`content/about.json`, `writing.json`, `research.json`, `reading.json`, `now.json`), or the page's switch in the editor | Yes |
| A new page (Projects, Talks…) | a Markdown file in `content/pages/` (`title`, optional `show`, `photo`, `description`, then the text), or Your pages in the editor | Yes |
| A setting the template already has | `content/site.json`, or the editor | Yes |
| Which section a field is edited under, in the editor | `site_pages` in `scripts/prepare.mjs` | **No** (template code) |
| A different layout or new behaviour | `src/` | **No**, see below |

If what they ask for needs `src/`, tell them, before you change anything, that the weekly update will undo it. Their choice is to keep updates (and lose the change), or turn updates off and keep the change: `"advanced": { "autoUpdate": false }` in `content/site.json`, or Site settings → Advanced → "Get improvements automatically" in the editor. Updates off means no more fixes from the template. Never turn them off without asking.

## content/custom.css

This template has no styles of its own: every page is HTML in the browser's defaults, and the only stylesheet it loads is `/custom.css`, built from `content/custom.css` (empty to begin with). Anything the owner wants to look different goes there. Keep it small, with a short comment above each change, so the owner can read it. Emptying the file brings back the plain look.

Example:

```css
/* A narrower column, easier to read on a wide screen */
body { max-width: 42em; margin: 2em auto; padding: 0 1em; }
```

## CSS doesn't exist: what you can change

Files: `src/pages/index.astro` (the home page, every section in order), `src/pages/writing/[slug].astro` (an essay), `src/pages/[page].astro` (one of the owner's pages), `src/layouts/Plain.astro` (the head), `src/scripts/live.ts` (synced posts and books).

### Colours and type

None are set: text, links and headings are the browser's own (usually Times, blue and purple links). Set them in `content/custom.css` with plain selectors.

### Parts of the page

`h1` the name · `img` the photo · `h2` each section (Contact, About, Work, Research, Writing, Reading, Now, Other) · `#writing` the writing list · `#reading` the book list · `hr` the rule before "Last updated". There are no classes.

## The editor's marks: data-field

The editor at `/admin` shows the page beside its form. Hovering a field outlines the part of the page that shows it, and clicking something on the page opens its field. It finds them by a `data-field` attribute on the element that shows the value:

- `data-field="site.oneLiner"`: a field of a content file, as `<file's name in the editor config>.<field>` (`site`, `about`, `now`, `research`, `reading`, `writing_page`).
- `data-field="writing:<slug>"`: one piece of writing in the list; `data-field="writing:<slug>.title"` its title on its own page. Your pages use `pages:<slug>`.

When you change markup in `src/`, keep these attributes on the element that shows the value. Missing marks break nothing; that part just doesn't light up.

## Ask first, or leave alone

- `wrangler.jsonc`: the Worker's name, storage ids and routes. Changing them breaks the site or loses the owner's data.
- `src/worker/`: sign-in for the editor, the reading and posts sync, the weekly update.
- `public/admin/` (the editor) and `scripts/prepare.mjs` (writes the editor's settings at build time).
- Never commit passwords, tokens or keys.


## Check your work

```sh
npm ci
npm run build   # runs scripts/prepare.mjs first; must succeed, or Cloudflare won't publish
npm test
npm run dev     # look at it; it prints the address
```

The shape of every content file is in `src/content.config.ts`. A build that fails on Cloudflare leaves the live site as it was, but tell the owner.

## Publishing

Pushing to `main` publishes. For anything bigger than a small style change, work on a branch, show the owner screenshots from `npm run dev`, and merge when they are happy. If Cloudflare is set to build other branches, it also gives each branch its own preview address.
