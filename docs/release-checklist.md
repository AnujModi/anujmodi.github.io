# Release checklist

## Before every push

- [ ] `npm test` passes
- [ ] `npm run check:release` says "Ready to publish"
- [ ] If layout, photos, fonts or scripts changed: `npm run lighthouse` exits without a failure
- [ ] New photos are in `src/assets` and shown with `DemoPhoto`, never linked from another site
- [ ] Looked at the changed page at phone and desktop width

Targets: Performance 95 or more; Accessibility, Best Practices and SEO 100. LCP under 2.5 s, CLS under 0.1, TBT under 200 ms. Scores vary by a few points between runs, so repeat a low result before acting on it. SEO is lower on the two demos on purpose: they are hidden from search because the businesses are invented.

## After publishing

- [ ] The workflow run is green, and both anujmodi.github.io and anujmodi.web.app show the change
- [ ] The home page, one case study and `resume.pdf` open on a phone
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) for the home page and one demo, mobile and desktop
- [ ] Shared link preview looks right

## Search Console

Once, after the first publish:

- [ ] Add `https://anujmodi.github.io/` as a "URL prefix" property and verify it with the HTML tag or file
- [ ] Submit `sitemap-index.xml` under Sitemaps
- [ ] Use URL Inspection on the home page, then Request indexing

After adding or renaming a page:

- [ ] URL Inspection > Test live URL says the page can be indexed
- [ ] The sitemap shows "Success"

Once a month:

- [ ] Pages report: the four main pages are indexed. The demos and `/resume/` should be listed as excluded by "noindex".
- [ ] Core Web Vitals report has no "Poor" pages. It stays empty until the site has enough visitors.
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) finds a valid profile page on the home page
