# Shopify Bits

Short, step-by-step series on how Shopify themes really work, from Liquid fundamentals to building client themes on Horizon. Built with [Astro](https://astro.build): every part is its own page with its own URL, title and description.

Twenty-four series, 129 parts, in five levels.

## Running it

Requires Node 22.23.4 or later.

```sh
npm install
npm run dev        # local site with live reload, at http://localhost:4321/shopify-bits/
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## How the project is organised

```
src/
  content/parts/<series-id>/<NN>-<slug>.md   one file per part
  data/site.json                             levels, topic tracks and the series list, in reading order
  data/legacy-hashes.json                    old single-page links (#cart-3) → new pages
  content.config.ts                          frontmatter rules for parts
  lib/site.ts                                URLs, ordering and helpers
  layouts/Base.astro                         <head>, SEO tags, page shell
  components/Sidebar.astro, Pager.astro
  pages/index.astro                          home: learning path and topic shelf
  pages/[series]/index.astro                 one overview page per series
  pages/[series]/[slug].astro                one page per part
  pages/search-index.json.ts                 data for the sidebar search
  scripts/site.js                            copy buttons, syntax highlighting, search, reading progress
  styles/site.css                            the whole design
```

A part's URL comes from its folder and file name: `src/content/parts/cart/03-changing-and-removing-lines.md` becomes `/cart/changing-and-removing-lines/`. The number only sets the order.

## Writing a part

Create a Markdown file in the series' folder:

```md
---
title: "Changing and removing lines"        # sidebar and browser tab
part: 3                                    # position in the series
eyebrow: "Part 3 of 6 · Change and remove" # small line above the heading
heading: "Changing the right line, every time"   # the h1; inline HTML like <code> is allowed
lede: "Adding is easy. Changing the right line is where most cart bugs live."
description: "Plain-text summary for search engines and link previews."
---

## A section heading

Normal Markdown: paragraphs, **bold**, `code`, lists, tables.

```liquid
{%- for item in cart.items -%}
  {{ item.title | escape }}
{%- endfor -%}
```
```

Only `title` and `part` are required. If `description` is missing, the lede is used.

Fenced code blocks are coloured in the browser, in the site's palette, and get a Copy button automatically. Use `liquid`, `html`, `js`, `css`, `json` or `sh` after the backticks; the highlighter handles all of them.

### The site's components

Markdown can't express everything, so these are written as HTML inside the Markdown file. Keep each one starting at the beginning of a line, with a blank line before and after.

```html
<p class="file">sections/main-product.liquid</p>          <!-- file label above a code block -->

<div class="note"><strong>Watch out</strong>Text of the note.</div>

<div class="flow">
<div class="step"><b>1. Click</b>The shopper presses Add.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Post</b>JavaScript sends the form.</div>
</div>

<div class="tablewrap"><table>…</table></div>              <!-- tables with HTML inside cells -->
```

In an HTML code block (`<pre><code>…</code></pre>`), you can mark lines: `<span class="del">…</span>` (red, removed), `<span class="add">…</span>` (green, added), and `<mark>…</mark>` (highlight). Escape `<` as `&lt;` inside HTML code blocks; fenced code blocks don't need it.

### Linking between parts

Every part page is two folders deep, so link with relative paths:

```html
<a href="../../sections/the-url-decides-the-data/">Section Rendering, Part 3</a>
```

Relative links keep working wherever the site is hosted.

### Finishing a series

The last part of each series ends with a "Next on the path" link to the first part of the next series. When you add a series, update the last part of the series before it.

## Adding a series

1. Add an entry to `series` in `src/data/site.json`, **in reading order** (fundamentals first). Give it a `level` (1–5) and a `track` (topic) from the lists in the same file.
2. Create `src/content/parts/<series-id>/` and add the parts.
3. Update the "Next on the path" line at the end of the previous series.

The home page, sidebar, learning path, series overview, Previous/Next links, search and sitemap all update from those files.

## Deploying

The site is static: any host that serves files works.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository, go to Settings → Pages and set Source to **GitHub Actions**. The site appears at `https://<owner>.github.io/<repo>/`; the workflow sets the base path from the repository name.

### Netlify

Connect the repository in Netlify. `netlify.toml` already sets the build command, the `dist` folder and `BASE_PATH=/`.

### Anywhere else

Set two environment variables when building:

```sh
SITE_URL=https://bits.example.com BASE_PATH=/ npm run build
```

`SITE_URL` is used for canonical URLs and the sitemap; `BASE_PATH` is the folder the site lives in (`/` at the root of a domain).

## Notes

- Reading progress and "pick up where you left off" are stored in each visitor's browser (`localStorage`), nowhere else.
- Old links from the single-page version, like `/#cart-3`, redirect to the matching page.
- Code samples are checked against Shopify's documentation but haven't all been run on a live store; test before using them in client work.
