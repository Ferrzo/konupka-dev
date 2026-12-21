# Project skills and workflows

This is a repository reference for common tasks, not an automatically installed agent skill. Follow `AGENTS.md` for project-wide guidance.

## Astro pages and components

- Add routes under `src/pages/` and use `BaseLayout.astro` for shared document structure. Set a meaningful title and description for each page.
- Use Astro frontmatter for server/build-time logic and component-scoped `<style>` blocks for local styling. Put genuinely shared styles in `src/styles/global.css`.
- Preserve one descriptive page H1, semantic landmarks, keyboard access, and responsive dark-only styling. Keep browser scripts limited to interactions that need them.
- The site uses server output with selective `export const prerender = true`; check whether a route is static or server-rendered before relying on request-specific data or headers.

## Portfolio content and images

- Add a Markdown entry in `src/content/portfolio/` following `src/content.config.ts`. Its filename becomes the project ID and route slug; `order` controls listing order.
- Add the referenced `logoId` file to `src/assets/images/logos/`, using a format supported by the relevant image glob. Use `astro:assets` for source assets and provide appropriate alt text.
- Optional project card screenshots belong in `src/assets/images/screenshots/`; set `screenshotId` to the image filename in the entry. Cards fall back to the existing logo when omitted. Use only approved images.
- Check the portfolio listing, detail page and homepage. The client strip follows `order`; featured cards use the explicitly selected IDs.

## Metadata, sitemap, and public files

- Shared SEO and social metadata are in `src/layouts/BaseLayout.astro`; site and sitemap settings are in `astro.config.mjs`. Keep canonical URLs, sitemap, `public/robots.txt`, and structured data aligned when changing the production domain.
- The contact success page is intentionally `noindex` and filtered from the sitemap. Review generated HTML and sitemap after changes.
- Files in `public/` are deployed at root-relative URLs. The About Me CV link is disabled by `cvDownloadUrl` in `src/data/profile.ts`. Set it only after an English PDF is verified and approved for publication. `public/konupka.pdf` remains directly accessible regardless of that setting.

## Netlify and checks

- The contact form is prerendered for Netlify form detection and posts to `/contact/success/`. Preserve its form name, hidden form-name field, and honeypot when modifying it. Test delivery and redirects on a deployed site.
- Run `npm run build` before finishing code changes, followed by `npm run test:build` to check generated static pages, internal links, sitemap and form markup. With a server running, `npm run test:site` checks the homepage and its project routes; set `TEST_SITE_URL` to target a different server. These checks do not verify hosted form delivery. Use `npm run dev` or `npm run preview` for relevant visual and interaction checks when available. Report checks that could not be run.
- Use `npm run test:e2e` for isolated headless Playwright checks. Install its browser with `npx playwright install chromium` after `npm ci`; the test runner starts Astro or reuses the local server. It covers representative routes at 320px, 375px, tablet and desktop widths, dark styling under both system color preferences, image loading, the skip link, contact-field focus and reduced motion. Axe scans WCAG A/AA rules on six pages at 320px and 1440px; contrast results that need manual review are attached to test results. These checks do not replace assistive-technology testing or a production form submission.
- Inspect deployed response headers and redirects separately from the build. Do not assume a static header rule also applies to every server-rendered response.
