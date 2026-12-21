# Project guidance

This repository is Jaromír Konůpka's personal portfolio. Keep changes consistent with the existing design and content; do not invent facts about the owner, clients, or projects.

## Stack and structure

- Astro 7 with TypeScript in strict mode, Astro components, Markdown content collections, and plain CSS. The Node requirement in `package.json` is 22.23.4 or newer; Netlify is configured to build with Node 24. Use npm and the committed lockfile.
- `src/pages/` defines routes; `src/layouts/BaseLayout.astro` supplies shared metadata, header, and footer; `src/components/` contains reusable components. Shared styling lives in `src/styles/global.css`, with component styles alongside markup.
- Portfolio entries live in `src/content/portfolio/` and are validated by `src/content.config.ts`. Their logos live in `src/assets/images/logos/` and are processed with `astro:assets`.
- `public/` contains files served at the site root without Astro asset processing. The existing CV file is `public/konupka.pdf`; the optional About Me download link is disabled by `cvDownloadUrl` in `src/data/profile.ts` until an English PDF is verified and approved. A file in `public/` is accessible by URL even when no link is shown.
- `astro.config.mjs` configures the Netlify adapter, server output, canonical site URL, trailing slashes, and sitemap. Individual pages may opt into prerendering. `netlify.toml` sets the deployment build command and output directory.

## Working conventions

- Follow the existing Astro and CSS patterns. Prefer semantic HTML, accessible controls, responsive layouts, and the dark-only design. Avoid adding client-side JavaScript or dependencies without a clear need.
- Keep page titles, descriptions, canonical URLs, and heading hierarchy accurate. The contact success page is intentionally excluded from the sitemap and marked `noindex`.
- Keep contact form fields and Netlify form detection compatible when editing the form. Verify hosted behavior on Netlify before claiming submissions work.
- When changing portfolio entries, follow the collection schema and ensure the referenced logo exists. Check links and factual claims rather than assuming they are current.
- Do not commit generated `dist/`, `.astro/`, `.netlify/`, or `node_modules/` files. Preserve unrelated user changes.

## Validation

- Install dependencies with `npm ci` when needed. Use `npm run dev` for local work and `npm run build` for Astro diagnostics and a production build. Netlify's configured build command is `astro build`, which does not include `astro check`.
- For isolated browser checks, run `npx playwright install chromium` once and use `npm run test:e2e`; Playwright can start a local server and does not use the user's browser profile.
- Test affected pages and interactions at desktop and mobile widths, including dark styling regardless of system color preference. Check generated metadata and sitemap when changing SEO or routes. A local build alone does not verify deployed redirects, HTTP headers, image processing, or form delivery.
- See `SKILLS.MD` for task-specific workflows and `IMPROVEMENTS.md` for the existing review and follow-up ideas.
