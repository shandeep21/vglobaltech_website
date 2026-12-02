# V Global Tech Solutions — website

Static marketing site built with [Astro](https://astro.build). No backend required.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # serve the built site
```

## Where things live

| What | File |
| --- | --- |
| Contact email, form endpoint, stats, values, process, industries, tech stack | `src/data/site.ts` |
| Services (all 11, with capability lists) | `src/data/services.ts` |
| Client case studies | `src/data/work.ts` |
| Colors, fonts, shared styles | `src/styles/global.css` |
| Pages | `src/pages/*.astro` |

Most copy changes only need an edit in `src/data/`.

## Before launch

- Set the real contact email in `src/data/site.ts` (`email`).
- Contact form: set `formEndpoint` (e.g. a Formspree URL) to receive submissions; otherwise the form opens the visitor's email app.
- Set the production domain in `astro.config.mjs` (`site`).
- Have the Privacy Policy and Terms (`src/pages/privacy.astro`, `terms.astro`) reviewed — they are templates.

## Deploy

`dist/` can be hosted anywhere static: Netlify, Vercel, Cloudflare Pages or GitHub Pages
(build command `npm run build`, output directory `dist`).
