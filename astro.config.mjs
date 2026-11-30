import { defineConfig } from 'astro/config';

// Pages build to /societe/index.html, /produits/damon-ultima/index.html…: served as /societe/,
// /produits/damon-ultima/, the same addresses as the current WordPress site, so existing links
// and search results keep working.
export default defineConfig({
  site: 'https://ormodentmaroc.com',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
});
