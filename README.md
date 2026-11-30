# Ormodent Maroc — new website

Astro 7 static site with a Three.js centerpiece (a Damon-style self-ligating bracket, built procedurally) and Lenis smooth scroll. All the content of ormodentmaroc.com, on the same addresses (`/societe/`, `/nos-produits/`, `/produits/<produit>/`, `/events/`, `/actualites/`, `/contact/`, the article pages).

| What | Where |
|---|---|
| Name, contact, nav, offers | `src/data/site.ts` |
| Products (33), families, groups | `src/data/products.ts` |
| Events, formations, séminaires | `src/data/events.ts` (upcoming vs past is decided at build time) |
| Articles | `src/data/news.ts` |
| Société page text, facts | `src/data/about.ts` |
| 3D bracket | `src/scripts/bracket-geometry.ts` (shape), `src/scripts/bracket-scene.ts` (stage) |
| Design tokens | `src/styles/global.css` (accent = Ormodent blue), `src/styles/ormodent.css` (added components) |
| Film (optional) | `public/media/film/` via `scripts/make_film.py <clip.mp4>`; the home page shows it once the manifest exists |

Commands: `npm install`, `npm run build`, `npm run preview` (port 4321), `python scripts/serve_lan.py` (phone preview on the Wi-Fi, port 4322).

The before/after video and the proposal email are in `presentation/`.
