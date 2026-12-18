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

## Still to be done

1. **Production domain and HTTP headers:** Verify the hosting platform, which host redirects to which, and align `site` in `astro.config.mjs`, `public/robots.txt`, social images, and structured data with the preferred host. Inspect deployed responses for redirects, caching, and security headers; static Netlify headers and server-rendered responses may need different configuration. Check Search Console and the submitted sitemap if access is available. Test before adding a content security policy because the site currently uses inline scripts and external fonts.
2. **Contact form:** Submit a real test through the deployed Netlify site and confirm form detection, delivery, spam handling, and the success redirect. Local builds cannot prove the hosted integration works.
3. **Privacy policy:** Verify the statements about IP data, Netlify processing, retention and deletion against actual hosting and email practices, and have the wording reviewed by an appropriate professional.
4. **Accessibility and mobile:** Complete keyboard navigation and focus checks across controls, test with assistive technology, and check reduced motion and contrast across both themes. Extend mobile testing beyond the contact and portfolio listing pages, including project details, privacy and success pages. Check heading and link contrast against actual backgrounds, not just color tokens.
5. **Content and structured data:** Check project claims, links and social profiles, review page-appropriate structured data, and verify social previews. Keep employment and availability current as circumstances change.
6. **Performance and reliability:** Measure real pages with Lighthouse and field data. Consider self-hosting or pinning the externally loaded font and skill icons, avoiding `@latest`, and reducing repeated inline CSS. Check image sizing and layout shifts on mobile.
7. **Maintenance:** Extend automated checks to the server-rendered homepage, external links and the hosted contact flow. The current build-output checks cover prerendered pages only and do not submit the form. Remove unused carousel components only after checking whether they are needed elsewhere.
8. **Font loading:** The build reports an Astro check hint for the font stylesheet's inline `onload` handler. Review the font-loading approach and existing footer icon implementation alongside performance and any future content security policy.
