# Post-deployment verification checklist

Run against the approved deployment after release; local build checks do not prove these hosted behaviors. Do not send a real test message until the owner authorizes it and can check the destination mailbox.

- [ ] HTTPS apex domain responds successfully; check certificate and homepage, portfolio, project, contact, privacy and success routes.
- [ ] HTTP and `www` redirect to `https://konupka.dev/`, preserving paths and query strings; check trailing-slash redirects.
- [ ] Inspect security headers on both a server-rendered page and prerendered pages, including HSTS, `X-Content-Type-Options` and `Referrer-Policy`.
- [ ] Check cache behavior for HTML, versioned CSS, fonts, image derivatives and favicon; verify Netlify image transformation and displayed quality.
- [ ] Verify `robots.txt`, sitemap index and sitemap URLs; ensure success page is excluded and has `noindex`.
- [ ] Confirm rendered canonical URLs, titles, descriptions, Open Graph/Twitter tags, structured data and 1200×630 social image; test actual previews on sharing platforms.
- [ ] Confirm Netlify detects the `contact` form and its honeypot, expected fields and redirect.
- [ ] With authorization, submit a real contact enquiry and confirm submission record, email notification, spam handling and success redirect. Clean up the test data according to the owner's retention process.
- [ ] Check desktop and mobile browsers for image loads, console errors, focus, form validation, navigation and responsive overflow.
- [ ] Measure deployed Lighthouse and, when available, field performance; compare with local lab results.
- [ ] Confirm whether the directly accessible `/konupka.pdf` should remain public, independent of the hidden download link.
