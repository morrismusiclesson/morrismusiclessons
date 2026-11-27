# morrismusiclessons.com

Landing page for Morris Music Lessons, built with [Eleventy](https://www.11ty.dev/) and hosted on Cloudflare (Workers static assets).

## Edit the content

All the words on the site live in **`src/_data/site.json`**. You can edit that file directly, or use Pages CMS (see below) to get a form in your browser.

Each build prints any `[TODO: ...]` placeholders that are still left on the page.

## Run it locally

```bash
npm install
npm start        # dev server at http://localhost:8080, reloads as you edit
npm run build    # builds the production site into _site/
```

## Project map

| Path | What it is |
|---|---|
| `src/_data/site.json` | All site copy, prices, and FAQ (also feeds the structured data) |
| `src/index.njk` | The landing page template, including the JSON-LD schema |
| `src/_includes/base.njk` | HTML shell: `<head>`, SEO/Open Graph tags, header, footer |
| `src/_includes/style.css` | All styles (inlined into the page at build time) |
| `src/thanks.njk`, `src/404.njk` | Form thank-you page and not-found page |
| `src/sitemap.njk`, `src/robots.txt` | Sitemap and crawler rules |
| `src/_headers` | Cloudflare response headers (security + font caching) |
| `wrangler.jsonc` | Cloudflare config (serves `_site/`) |
| `.pages.yml` | Pages CMS editing form |
