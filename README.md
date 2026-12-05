# alcoceba.cat

Official website of Catalan painter **Alcoceba Serrà** (*Palette knife oil paintings on canvas, watercolours*).

## Features

- **Static Multilingual Support (`ca` / `es` / `en`)**:
  - Catalan (default): `/` and `/biografia/`
  - Spanish: `/es/` and `/es/biografia/`
  - English: `/en/` and `/en/biografia/`
- **Masonry Gallery & Responsive Lightbox**: 67 artworks with WebP thumbnails (`public/gallery/thumb/`) for fast grid loading and full-resolution JPGs (`public/gallery/jpg/`) for the fullscreen viewer, supporting keyboard navigation (`←`, `→`, `Esc`) and mobile/tablet touch swipe gestures.
- **SEO & GEO Ready**:
  - Canonical URLs, `hreflang` alternates, Open Graph, and Twitter Cards.
  - Schema.org JSON-LD (`WebSite`, `Person`, `CollectionPage`/`ImageGallery` with `VisualArtwork`, `ProfilePage`, and `FAQPage`).
  - Dynamic `sitemap.xml`, `robots.txt` (with AI search crawlers allowed), and `llms.txt` / `llms-full.txt`.
- **Tech Stack**: [Astro 5](https://astro.build/) + [Tailwind CSS 4](https://tailwindcss.com/).
- **Deployment**: Configured for **GitHub Pages** with a custom domain (`public/CNAME` → `alcoceba.cat`) and GitHub Actions (`.github/workflows/deploy.yml`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
