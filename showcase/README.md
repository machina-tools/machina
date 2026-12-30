# Interactive demos

The Pages workflow runs `python3 showcase/build.py _site` once the website is assembled. It builds the Italian directory at `/demos/` and the English version at `/demos/en/`. Both work without JavaScript. Filters use shareable query strings such as `?type=business` and `?lang=it`.

## Add or change a project

1. Check the actual anonymous experience with sample data, including an alternate case. Confirm permission to feature the work. Leave personalised, restricted and unpublished demos out of this gallery.
2. Stage the public demo files explicitly in the Pages workflow. Add one entry to `projects.json` for each reusable project. Choose its canonical browser entry point, actual language, category, cover colour class from `showcase.css`, and one short task to try in each translation. The array controls display order. For a dedicated deployment register only the slug in `EXCLUDED` in the builder. Never add a link or image for that deployment to the gallery.
3. Save a clean screenshot of synthetic data in `previews/<id>.webp` (about 1100 × 740 pixels, no browser chrome). Update the two 1200 × 630 social covers if the featured row changes.
4. Run the build against the assembled output directory and serve that directory locally. Check both versions on mobile and desktop, the empty filter state, keyboard focus, back navigation and the real destinations. Check them again after the approved deployment.

The build fails on unclassified demo directories, missing local targets, missing previews or duplicate entries. It copies only named assets into the public directory. Do not publish a working directory or generate entries from an unrestricted directory listing.

## Contact pages

The gallery header links to /blog/ and the corresponding /contact/ or /contact/en/ page. Use header.html for shared navigation and build.py for bilingual copy. Contact links on the English homepage and blog go to /contact/en/. The client sends JSON directly to the single allowed origin and endpoint in contact.js and contact.html. Keep the receiver separate from this public repository. There are no mail credentials, attachments or third-party scripts in the form. Never use real submissions in CI. Intercept requests in browser tests and check validation, an unavailable service, uncertain responses and a successful acknowledgement.

## Workshop calculators

Run `python3 showcase/officine.py _site` before building the gallery. The template and the three reviewed examples in `officine.json` produce independent Italian pages. All calculations run in the browser. The gallery link `/demos/?type=officine` selects these three cases and preserves the filter when switching languages. Keep the scenarios synthetic, update the matching previews and check the initial margin, alternate case, input errors, reset and print from each page.

The article at /blog/posts/margine-commessa-officina/ opens a fixed variation of Piccole serie with ?esempio=sei-ore. Keep the default values on the original links. After the result, link to /contact/?officina= followed by the reviewed slug. The article uses officina=articolo. Only these four labels appear in the editable contact message. Never include numbers from the calculator, client data or a free-form URL parameter. Keep the language links in sync and use intercepted responses for all form tests.
