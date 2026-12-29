# Interactive demos

The Pages workflow runs `python3 showcase/build.py _site` once the website is assembled. It builds the Italian directory at `/demos/` and the English version at `/demos/en/`. Both work without JavaScript. Filters use shareable query strings such as `?type=business` and `?lang=it`.

## Add or change a project

1. Check the actual anonymous experience with sample data, including an alternate case. Confirm permission to feature the work. Leave personalised, restricted and unpublished demos out of this gallery.
2. Stage the public demo files explicitly in the Pages workflow. Add one entry to `projects.json` for each reusable project. Choose its canonical browser entry point, actual language, category, cover colour class from `showcase.css`, and one short task to try in each translation. The array controls display order. For a dedicated deployment register only the slug in `EXCLUDED` in the builder. Never add a link or image for that deployment to the gallery.
3. Save a clean screenshot of synthetic data in `previews/<id>.webp` (about 1100 × 740 pixels, no browser chrome). Update the two 1200 × 630 social covers if the featured row changes.
4. Run the build against the assembled output directory and serve that directory locally. Check both versions on mobile and desktop, the empty filter state, keyboard focus, back navigation and the real destinations. Check them again after the approved deployment.

The build fails on unclassified demo directories, missing local targets, missing previews or duplicate entries. It copies only named assets into the public directory. Do not publish a working directory or generate entries from an unrestricted directory listing.
