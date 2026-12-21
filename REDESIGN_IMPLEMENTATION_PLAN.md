# Portfolio redesign implementation plan

**Status:** Phases 1–4 implemented and locally reviewed; production and assistive-technology follow-ups remain. The Product Owner deferred new images. Production deployment requires separate explicit approval.

## Repository assessment

- The site uses Astro 7, TypeScript, plain CSS, Astro content collections and the Netlify adapter. Existing routes include the homepage, portfolio listing and seven project detail pages, contact, contact confirmation and privacy policy.
- `BaseLayout.astro` provides shared metadata, canonical URLs, structured data, the header and footer. `astro.config.mjs` sets the canonical domain, trailing slashes and sitemap exclusion for the noindex contact confirmation page. `public/robots.txt`, Netlify headers and middleware are separate parts of the existing deployment setup.
- `Header.astro` and `Navigation.astro` contain the existing handwritten Rock Salt logo and main navigation. `ThemeIcon.astro` and an inline script in `BaseLayout.astro` implement theme switching and persistence. Dark-theme overrides also exist in global styles and individual pages, including privacy, project details and the success page.
- The homepage uses the existing hiking illustration and portfolio collection. Its featured projects currently come from collection order: KARDEF, CZUB and Siko. The requested order is CZUB, Siko and KARDEF, so feature selection should use stable project IDs rather than relying on general collection order.
- The portfolio collection contains the requested projects' titles, descriptions, roles, technologies and logos, plus four other commercial entries. The portfolio listing and individual detail pages already consume this collection. The existing `PortfolioItem.astro` is a different, apparently unused component; evaluate it before deciding whether to reuse or replace it.
- `contact.astro` is prerendered and contains the existing Netlify form name, hidden form-name field, honeypot, required fields, consent and success action. The privacy policy is linked from the form. The current footer has GitHub, email and LinkedIn links but no visible privacy link; the redesign should add one while retaining those destinations.
- A local, uncommitted change in `Footer.astro` adds the owner's name to the copyright. Preserve and incorporate it.
- `public/konupka.pdf` and the disabled homepage download flag are an existing prepared CV feature. Preserve the PDF and an equivalent disabled implementation.
- Playwright covers routes, images, focus, reduced motion, accessibility and metadata. Current tests assume two themes and the current homepage markup; these must be updated without losing their useful coverage. Axe's automated checks do not prove full WCAG 2.2 AA conformance.
- Prior work documented in `IMPROVEMENTS.md` includes production checks and post-deployment follow-ups for social previews, headers and dependencies. This plan does not assume those follow-ups are complete.

## Assets and content

- **Available:** `src/assets/images/hike_image.svg`, seven existing project logos, the self-hosted handwritten font, existing social icons and the social preview image. The hiking SVG is a square illustration; assess how well it integrates into the wider hero without distorting or obscuring it.
- **Missing:** project screenshots and a separate cycling illustration are not present in the repository. The supplied `public/landscape-silhouette.svg` is used decoratively behind About Me. The supplied reference shows an intended atmosphere, not reusable image assets. For project cards, use the existing logos in deliberately designed image areas until genuine screenshots are available with permission. For the secondary illustration, reuse the existing hiking artwork or use a restrained decorative treatment; do not imply that it depicts cycling. Do not invent project screenshots.
- **Optional Product Owner input:** supply or authorize project screenshots and a cycling illustration, including permission to use them. These are not blockers to an implementation using the above fallbacks.
- The brief supplies the requested senior positioning, expertise labels, AI-assisted workflow and personal interests. Use that approved copy while keeping the existing project collection as the source for project-specific claims. Preserve the previously confirmed current employment and availability where appropriate. Avoid adding unsupported responsibilities, results or endorsements.

## Phase 1 — Design foundation

1. Establish dark-only tokens for text, navy surfaces, purple accents, spacing, borders, radii, shadows, container sizes and motion in `global.css`. Use responsive CSS breakpoints consistently; CSS custom properties cannot directly replace media-query conditions.
2. Set `color-scheme: dark` and an initial dark background in CSS. Remove the theme initialization script, toggle component, theme storage and system-preference logic. Inventory all `.dark` selectors and legacy tokens first, then migrate every route, including project details, privacy and contact confirmation, before deleting old definitions. Remove theme-only assets only after checking all references.
3. Restyle the shared header and footer, retaining the handwritten logo, current destinations and existing footer edit. Provide usable responsive navigation at 320px with keyboard-visible focus; a wrapping navigation avoids unnecessary JavaScript if it fits. Add a privacy-policy link.
4. Review the shared layout's title, description and person structured data against the approved senior positioning while preserving canonical, sitemap, noindex and social-preview behavior.
5. Update theme-dependent tests to check dark presentation with both light and dark OS preferences, including first paint and no theme toggle. Update `AGENTS.md` and `SKILLS.MD` after the actual stack and workflow change.

**Phase checks:** Astro diagnostics and build; inspect each route for readable dark styling, focus and no theme flash; verify metadata and sitemap tests. Record results and outstanding issues before proceeding.

### Phase 1 validation — 21 December 2026

- `npm run build` passed with no Astro diagnostics; `npm run test:build` passed all five checks, including form and sitemap coverage.
- The isolated Playwright suite passed 26 tests. It checked representative pages at 320, 375, 768, 1024 and 1440px, accessibility scans at 320 and 1440px, metadata, form focus and dark styling with JavaScript disabled under both system color preferences.
- Captured local desktop and narrow-mobile screenshots of the homepage, portfolio, project, contact and privacy pages. Visually reviewed homepage and portfolio at 1440px and contact at 320px. These phase-one checks do not replace the full phase-four visual review.
- The current homepage still describes the owner as a frontend developer, so its structured data remains aligned with that wording. Update the displayed title and matching metadata together in phase 2.
- Existing public image files were retained to preserve their direct URLs. New imagery remains deferred. No production deployment or hosted form submission was performed.

## Phase 2 — Homepage

1. Build the reference-inspired responsive hero with the approved name, senior title, expertise line, concise introduction, availability and two CTAs. Prioritize text and actions before the illustration on mobile. Keep existing hiking art undistorted and accessible as decorative or descriptive according to its final role.
2. Create a compact “Clients & Companies” strip from existing collection data. Use logos where legible and suitable, with text fallback and appropriate accessible names. Avoid suggesting endorsements.
3. Introduce a reusable project card based on the content collection. Select CZUB, Siko and KARDEF by ID in the requested order; provide real logos as the initial image fallback, titles, excerpts, technology tags and links to existing detail routes. Include the portfolio link.
4. Replace technology tiles with the four concise expertise areas from the brief. Combine the existing professional and interests content into About Me, followed by the contact CTA. Retain the disabled CV capability.
5. Use restrained surfaces, typography and spacing rather than global card treatment. Keep semantic heading order, responsive image sizing, lazy loading for below-the-fold imagery and reduced-motion behavior.

**Phase checks:** Test CTA and project links, content order, client contrast and keyboard navigation. Capture and inspect homepage screenshots at all five requested viewport widths.

### Phase 2 validation — 21 December 2026

- Implemented the new homepage using the existing hiking illustration and portfolio collection. The selected projects are explicitly ordered CZUB, Siko and KARDEF Group; the reusable project card uses their existing logos while new imagery is deferred.
- Homepage metadata and Person structured data now match the approved senior title. The disabled CV download remains available in source.
- Astro checks, production build and five build-output checks passed. The isolated Playwright run passed 27 application tests, plus a temporary screenshot capture. The existing-server site-output checks passed all three tests.
- Captured and reviewed full-page homepage screenshots at 1440, 1024, 768, 390 and 320px. Corrected a logo crop found during review and recaptured the screenshots. The Astro development toolbar is visible in screenshots from the local dev server, not a feature of the production page.
- The supplied landscape silhouette was added behind About Me and checked at desktop and mobile widths.
- Portfolio and contact redesign, full three-page visual acceptance, assistive-technology testing and production verification remain for later phases. No deployment was performed.

## Phase 3 — Portfolio and contact

1. Reuse the project card and existing collection for the portfolio listing, keeping all seven existing commercial projects and their URLs. Retain project detail pages and their existing descriptions, responsibilities, technologies and metadata; adjust their styling as necessary for the new tokens. Extend the schema only if an actual permitted image or needed presentation field warrants it.
2. Restyle contact and confirmation pages consistently while preserving the exact form name, method, field names, Netlify detection attributes, honeypot, validation, privacy consent and success redirect. Keep the privacy page readable in the new design.
3. Preserve the site's existing sitemap, robots, redirects, Netlify configuration, security headers, structured data and share tags unless a specific correction is needed. Avoid changing functioning integrations.

**Phase checks:** Run build-output checks for routes, sitemap, form markup and metadata; exercise navigation, form validation, keyboard focus and the confirmation page locally. Local checks cannot establish that hosted Netlify submissions are delivered; the existing production form was confirmed by the owner.

### Phase 3 validation — 21 December 2026

- The portfolio listing now shares the homepage project card and retains all seven project routes. Contact and confirmation pages use the redesign surfaces and controls; the Netlify form fields and configuration remain unchanged.
- `npm run build` passed with no Astro diagnostics, and all five build-output checks passed, including form and sitemap coverage.
- All 29 Playwright tests passed, including seven project links, form validation, keyboard focus, responsive overflow and automated accessibility checks. The browser suite used a temporary local Astro configuration without the Netlify adapter because its development integration writes outside the workspace; the production build used the real configuration.
- Hosted form delivery was not tested. Full visual acceptance, assistive-technology testing and production verification remain in phase 4.

## Phase 4 — Quality assurance and visual acceptance

1. Run `npm run build`, `npm run test:build`, applicable site-output checks and the updated isolated Playwright suite. Cover all existing routes and relevant project detail pages, including narrow/mobile navigation, responsive overflow, focus, reduced motion, image loading and console errors.
2. Run automated accessibility scans for representative pages and manually inspect contrast, focus visibility, semantic headings, control labels and keyboard operation. Include WCAG 2.2 AA considerations such as target size and focus appearance. Record any items requiring assistive-technology testing or manual review instead of claiming certification.
3. Capture **full-page screenshots** of `/`, `/portfolio/` and `/contact/` at **1440, 1024, 768, 390 and 320 CSS pixels**: 15 screenshots in total. Inspect all captures against the supplied reference for layout, typography, spacing, image integration, content hierarchy and overflow. Fix issues and repeat affected captures. Keep screenshots as review artifacts, without committing generated files unless requested.
4. Verify canonical and Open Graph URLs, titles, descriptions, social image, structured data, sitemap and noindex behavior against the rendered pages. Review existing `IMPROVEMENTS.md` follow-ups and document what was completed and what still requires deployment, production testing or owner input.
5. Summarize changed files, phase validation, any asset or accessibility limitations and visual evidence for Product Owner review. Do not deploy without explicit approval.

### Phase 4 validation — 21 December 2026

- `npm run build`, five build-output checks, three local site-output checks and the Playwright suite passed. Browser coverage includes all seven project detail pages at 320, 375, 390, 768, 1024 and 1440px, console and page errors, image loading, keyboard focus, reduced motion and form validation. Browser checks used an isolated local configuration without the Netlify adapter; the build used the actual Netlify configuration.
- Axe scans found no automated violations on six representative routes at 320 and 1440px. A keyboard traversal at both widths checked focus outlines across all routes, and the long Nedbank website link was fixed to wrap within the narrow layout. The contact checkbox was enlarged to 24px. Heading hierarchy and form labels were reviewed; inline privacy links retain their text-sized targets. Representative foreground/background contrast calculations passed, including 6.29:1 for white on the primary button. These checks are not a WCAG certification; assistive-technology testing and review of any unresolved rendered contrast remain open.
- Captured and inspected the 15 full-page homepage, portfolio and contact screenshots at the five requested widths against the reference. The mobile Selected Work heading spacing was corrected and affected captures repeated. Screenshots are local review artifacts in `/private/tmp/konupka-phase4/`, not repository files. Existing logos and hiking art remain the approved fallback for deferred imagery.
- Local metadata checks covered canonical and Open Graph URLs, titles, descriptions, social image, structured data and confirmation noindex. Build checks covered the sitemap and form markup. No deployment or hosted form submission was performed; deployed headers, redirects, social previews, form delivery and performance remain production follow-ups in `IMPROVEMENTS.md`.

## Risks and decisions

- **Cross-page theme regression:** removing dark overrides before migrating every page could recreate unreadable text, including the recently corrected client links. Migrate and test all routes together.
- **Form delivery and privacy:** visual refactoring must not alter Netlify discovery, field names, consent or redirect. Hosted delivery remains a separate verification.
- **SEO and route stability:** preserve existing URLs and indexing rules; update only text metadata and schema properties supported by the approved content.
- **Asset rights and fidelity:** actual screenshots and a cycling image require suitable, permitted source files. Existing logos and hiking art provide a safe first implementation, with a different look from the reference.
- **User changes:** preserve the existing uncommitted footer change and any other changes present when implementation starts.
- **Scope:** no independent projects, new framework, production deployment or unrelated dependency upgrade is planned.

## Approval gate

The Product Owner authorized phases 1 and 2 and deferred new images. Further implementation follows the requested phase scope. Production deployment still requires explicit approval.
