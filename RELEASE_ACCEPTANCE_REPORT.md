# Portfolio release acceptance report

Date: 21 December 2026

## Recommendation

**READY FOR PRODUCT OWNER REVIEW, subject to the decisions below.** This is not production acceptance or authorization to deploy. Confirm current employment, availability, project claims and existing public CV before releasing. The privacy review requires a separate owner decision before any related changes. Complete the separate [production verification checklist](PRODUCTION_VERIFICATION_CHECKLIST.md) after an explicitly approved deployment.

## Implementation

- Preserved the approved dark layout, existing routes and integrations. The hero uses the owner-provided `public/hero-portrait.webp`; About Me retains the hiking illustration. Smaller derivatives of the existing artwork and favicon reduce transfer size while preserving the original files.
- Balanced monochrome client logos; the portfolio leads with CZUB, Siko and KARDEF Group and uses the requested introduction. Internal card links use a right arrow; project website links retain the external arrow. Existing project descriptions and commercial collection were preserved for owner verification.
- Contact links use SVG icons; placeholders and the native checkbox were refined. The form name, POST method, Netlify detection attributes, hidden form name, honeypot, required fields, consent and redirect remain in place. The confirmation page was reviewed.
- The title uses Senior Frontend Developer, AI is described as part of the engineering workflow, and availability is centralized in `src/data/profile.ts`. The disabled CV link is in About Me, ready for an owner-approved English PDF. The previously existing `public/konupka.pdf` is still directly accessible by URL even while the link is hidden.
- Existing 1200×630 `public/social-card.png` supplies the social card. Canonical domain, Open Graph and Twitter metadata, structured data, sitemap, robots and favicons were reviewed. No external deployment or form submission occurred.

## Files and components

Changes in this work include `src/data/profile.ts`, `src/pages/index.astro`, `src/pages/portfolio/index.astro`, `src/pages/contact.astro`, `src/components/Header.astro`, `src/components/ProjectCard.astro`, `src/components/HeroArtwork.astro`, `src/components/LineIcon.astro`, `src/layouts/BaseLayout.astro`, `src/content.config.ts`, `src/assets/images/hike_image-optimized.webp`, `public/favicon-48.png`, tests, and project documentation. The optional screenshot support and hero/icon components include earlier, uncommitted refinements preserved in this work.

## Automated and manual validation

- `npm run build`: Astro diagnostics passed with zero errors, warnings or hints; production Netlify build succeeded. `npm run test:build`: 5/5 passed. `npm run test:site`: 3/3 passed. Playwright: 33/33 passed against the built site, including 12 representative axe scans, metadata, form validation, image loading, dark-only rendering with JavaScript disabled, reduced motion, route checks and responsive overflow at 320, 375, 390, 768, 1024 and 1440px.
- Local production review server served prerendered `dist/` files and the compiled Netlify SSR handler. For Netlify image URLs it served untransformed source images; this cannot verify Netlify's actual image service, hosted headers, redirects, caching or delivery.
- Captured and inspected 30 full-page screenshots, covering homepage, portfolio, CZUB detail, contact, privacy and confirmation at 320, 390, 768, 1024 and 1440px. Lazy images were explicitly loaded before capture. Review artifacts: `/private/tmp/konupka-release/` (`*-review.jpg` contact sheets and individual PNGs). Navigation wraps without a hamburger; cards, contact form, footer and imagery remained readable without detected horizontal overflow.
- Keyboard traversal of 12 routes at 320 and 1440px found no missing focus outlines or off-screen focused controls. Native form labels, required-field validation, consent checkbox, headings, decorative image alternatives and focus were reviewed; browser-native validation popups vary by browser and OS and are not custom themed. Automated scans and local review are not WCAG certification. Assistive-technology testing and remaining indeterminate rendered-contrast cases are still open.
- Internal links and generated sitemap are tested. The owner must confirm historical project responsibilities and outcomes: these cannot be independently established from repository content. There is no new claim of independently verified employment or availability.
- Technical review: no active theme toggle or theme initialization remains; no runtime dependency was added. Existing unused components and legacy styles were identified but retained to avoid unrelated removal. Existing public URLs were preserved.

## Lighthouse — local mobile lab

Lighthouse 13.9.1, local production-build review server, simulated mobile throttling, one run per route. These measurements predate the supplied hero portrait and should be repeated for the updated homepage. Scores are 0–100; timings are laboratory estimates, not field or hosted production measurements. Images served through Netlify's image endpoint were emulated with untransformed sources; the local server does not reproduce Netlify compression, caching or network behavior.

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 98 | 100 | 100 | 100 | 2.4 s | 0 |
| Portfolio | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| Contact | 100 | 100 | 100 | 100 | 0.8 s | 0 |

Before asset optimization, the local home run reported 75 performance and 23.6 s LCP, with a 4.1 MB SVG and 324 KB favicon served uncompressed. The new derived WebP is about 124 KB and the new favicon is about 6 KB; final homepage transferred approximately 381 KiB in this local setup. Lighthouse reports approximately 140–150 ms possible savings from render-blocking CSS; revisit only with deployed measurements. Actual CDN compression and image transforms can materially change these results.

## Findings and owner decisions

### BLOCKER

- No known local functional blocker. The production environment is not yet verified.

### REQUIRED BEFORE RELEASE

- Owner: confirm that current Actum Digital employment and immediate freelance/B2B availability are still accurate. Both the visible homepage and Person structured data contain employment information. Confirm project responsibilities and outcome statements, especially older historical projects; the repository alone cannot independently validate them.
- Owner: confirm whether existing `/konupka.pdf` is authorized for public access. A hidden link does not prevent direct access. Do not enable the About Me download until an approved English PDF is verified and `cvDownloadUrl` is set appropriately.
- Owner/privacy adviser: review whether the present consent approach is appropriate and whether to retain or revise it. No change has been made to consent, form requirements or privacy policy. Any change needs owner approval and coordinated policy/form review.

### OPTIONAL POST-RELEASE IMPROVEMENT

- Supply approved project screenshots if desired; the existing logos remain as fallbacks.
- Complete screen-reader testing, review any unresolved contrast cases, and check additional devices and browsers. Native browser validation messages are accessible browser UI but are not visually identical between browsers.
- Existing privacy text renders a few missing spaces around inline links and emphasized text; no policy edits were made under the instruction to preserve it. Review wording, spacing and the statement about continued use with the owner before changing it.
- Review old unused components and duplicate legacy CSS only in a separately scoped cleanup. Investigate deployed CSS delivery and field performance, external links, and previously documented dependency findings.

## Consent assessment — separate from implementation

The form currently requires an unchecked `gdpr` checkbox before submission, and the privacy policy expressly names consent under GDPR Article 6(1)(a) for responding to enquiries. It also describes withdrawal and retention. The checkbox and policy remain unchanged.

Consent is not the only possible legal basis under GDPR. Depending on the actual circumstances, a privacy adviser could assess another basis, such as legitimate interests, along with necessity, balancing, transparency, the current consent wording and any transitional implications. A form checkbox should not be silently removed or relabeled while the privacy policy states consent as the basis. The [European Commission's overview of legal grounds](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data_en) describes the available bases and information requirements; [ICO guidance on legitimate interests](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/legitimate-interests/when-can-we-rely-on-legitimate-interests/) describes the need for a contextual assessment. These sources do not determine the correct basis for this site.
