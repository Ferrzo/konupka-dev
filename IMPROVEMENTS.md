# Website review and next steps

This review covers the Astro source and production build. The apex homepage was reachable through a web reader, but direct DNS access and the www host were unavailable in this environment. Verify deployment behavior after deployment.

## Implemented from the CSS and content review

- Removed unused legacy navigation CSS and the global section blur; replaced broad transitions with explicit properties.
- Added responsive heading and card spacing, a narrow-screen portfolio grid, focus indicators, reduced-motion rules, and solid heading colors.
- Replaced the moving homepage carousel with a collection-backed project strip and featured case studies. The introduction now reflects the confirmed Actum Digital employment and immediate freelance/B2B availability. The CV section remains disabled.
- Added a 1200×630 social image and updated Open Graph and Twitter metadata.
- Added a skip link, current-page navigation semantics and a keyboard focus indicator for contact fields. The theme toggle now exposes its state, applies the saved or system theme before content, and works when browser storage is blocked. A desktop Chrome check confirmed that the toggle changes theme and state, and that the skip link appears and moves focus to the main content.
- Improved header wordmark and navigation contrast after inspecting the light theme. The contact and portfolio layouts were visually checked at a 320px emulated width.
- Added `npm run test:build` to check prerendered page structure, metadata and local links, sitemap entries, and Netlify form markup after a build.
- Improved accent text, button and page-background colors, and added dark-theme styles to the privacy card. Calculated contrast for the base light-card accent is 7.96:1, the dark-card accent is 9.81:1 against the opaque card color, and white on each button gradient endpoint is at least 6.29:1. These token checks do not replace testing actual composited backgrounds and states.
- Self-hosted the existing Rock Salt font and Devicon v2.17.0 skill icons with their licenses. Removed the old external font handler and unused carousel components. Local HTTP checks confirm all seven skill icons are served.
- Added `npm run test:site` for the server-rendered homepage and its project links. Updated Atos, BookTickets and KARDEF URLs to their verified redirect destinations.
- Checked production on 18 December 2026: `www.konupka.dev` returned a 301 to the apex domain, which returned HTTP 200 from Netlify with HSTS and `X-Content-Type-Options: nosniff`. The public sitemap index was reachable. The deployed homepage appeared to be older than the local changes.
- Checked the project-detail, privacy and confirmation pages at 320px in Chrome's dark-theme emulation and removed extra privacy-page padding. Updated the privacy page to acknowledge that the provider may process technical data such as IP addresses and removed an unverified blanket compliance/DPA claim.
- Added `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` to Netlify's static headers and Astro's server-rendered responses. The server-rendered headers were checked locally; deployed responses still need checking.
- The site owner confirmed that the contact form works, that Netlify Forms submissions are received, and that resolved enquiries and their copies are deleted within 90 days. The owner also confirmed that the privacy policy is set up.
- Added isolated Playwright Chromium checks for six routes at 320px, 375px and 1440px in both themes, plus theme persistence, keyboard skip navigation, contact-field focus and reduced motion. The tests passed with both an existing server and an automatically started server.
- Updated Astro to 7.5.2 and the Netlify adapter to 8.2.15 with compatible dependency updates. Configured Netlify to build with Node 24 and updated the minimum local Node requirement to 22.23.4. The build, output checks and Playwright suite pass with the updated tree.

## Still to be done

1. **Production domain and HTTP headers:** Recheck redirects, headers, canonical URLs and the sitemap after deploying these changes. Confirm Search Console has the submitted sitemap if access is available. Assess additional response headers for static and server-rendered pages separately; test any content security policy against inline scripts and external resources.
2. **Accessibility and mobile:** Complete keyboard focus checks across all controls, test with assistive technology, and check actual rendered color contrast in both themes. Playwright checks reduced motion and horizontal page overflow for representative routes and sizes, but do not constitute a complete accessibility audit.
3. **Content and structured data:** Check project claims, links and social profiles, review page-appropriate structured data, and verify social previews. Keep employment and availability current as circumstances change.
4. **Performance and reliability:** Measure real pages with Lighthouse and field data. Consider reducing repeated inline CSS. Check image sizing and layout shifts on mobile; the changes to asset hosting have not been benchmarked.
5. **Maintenance:** Extend automated checks to external links. The owner confirmed the contact form works; local tests do not submit it. External destinations were checked on 18 December 2026; responses can differ by client, so failures require review rather than automatic link removal.
6. **Footer icons:** Review the existing image-replacement implementation and asset licensing before simplifying it. Existing links already have accessible labels.
7. **Dependencies:** On 18 December 2026, compatible updates reduced `npm audit` from 49 findings to 14 (13 moderate, 1 high, 0 critical). The remaining findings involve transitive dependencies including `tar`, `minimatch` and `css-what`; npm attributes some to direct packages through those dependencies. A second compatible audit fix did not reduce the count, and its forced suggestion would downgrade Astro or the Netlify adapter across major versions. Revisit upstream fixes and assess which paths are reachable rather than applying a forced downgrade. The updated Netlify Node version must be verified on the next deployment.
