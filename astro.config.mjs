import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site is hosted. Override with environment variables when building:
//   GitHub Pages (project site): SITE_URL=https://<user>.github.io  BASE_PATH=/shopify-bits
//   Netlify or a custom domain:   SITE_URL=https://bits.example.com BASE_PATH=/
// Netlify sets URL automatically, so a Netlify build needs only BASE_PATH=/ (already in netlify.toml).
const site = process.env.SITE_URL || process.env.URL || 'https://saabbir.github.io';
const base = process.env.BASE_PATH || '/shopify-bits';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // Code is coloured in the browser by src/scripts/site.js, so Markdown and HTML parts look the same.
    syntaxHighlight: false,
    smartypants: false
  }
});
