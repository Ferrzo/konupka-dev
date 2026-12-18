# Website review and next steps

This review covers the Astro source and production build. The live site and its HTTP response headers could not be checked because the domain was unreachable from the review environment. Verify these items after deployment.

## Priorities

1. **Production domain and HTTP headers:** Confirm which host Netlify redirects to, and align `site` in `astro.config.mjs`, `public/robots.txt`, social images, and structured data with that host. Inspect the deployed responses for redirects, caching, and security headers; static Netlify headers and server-rendered responses may need different configuration. Test before adding a content security policy because the site currently uses inline scripts and external fonts.
2. **Contact form:** Submit a real test through the deployed Netlify site and confirm form detection, delivery, spam handling, and the success redirect. Local builds cannot prove the hosted integration works.
3. **Privacy policy:** Verify the statements about IP data, Netlify processing, retention and deletion against actual hosting and email practices, and have the wording reviewed by an appropriate professional.
4. **Accessibility and mobile:** Test keyboard navigation, focus visibility, contrast in both themes, and small screens. Respect `prefers-reduced-motion` for the continuous profile and logo animations. The portfolio grid has a 320px minimum column width, which may overflow narrow viewports after padding.
5. **Content and structured data:** Check that employment, project claims, links and social profiles are current. The shared Person schema names Actum Digital on every page, while the homepage describes freelance work. Use page-appropriate structured data and a purpose-made social sharing image.
6. **Performance and reliability:** Measure real pages with Lighthouse and field data. Consider self-hosting or pinning the externally loaded font and skill icons, avoiding `@latest`, and reducing repeated inline CSS. Check image sizing and layout shifts on mobile.
7. **Maintenance:** Add automated checks for rendered metadata, heading hierarchy, sitemap entries, broken links, and the contact flow. Consolidate the homepage logo carousel with portfolio content so recent projects do not need to be updated separately.

The build currently reports an Astro check hint for the font stylesheet's inline `onload` handler. Review the font-loading approach alongside any future content security policy.
