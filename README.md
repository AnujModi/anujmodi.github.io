# anujmodi.github.io

My portfolio: experience, projects and case studies.

**Live:** [anujmodi.github.io](https://anujmodi.github.io) · Backup: [anujmodi.web.app](https://anujmodi.web.app)

## Built with

Astro, TypeScript, Vitest, Playwright, axe, Lighthouse, GitHub Actions, GitHub Pages and Firebase Hosting.

## Run it locally

Requires Node.js 24 or later. On Windows, the browser tests use the installed Microsoft Edge.

```bash
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm test` | Unit tests, build, then browser and accessibility tests |
| `npm run build` | Build the pages and `resume.pdf` |
| `npm run preview` | Open the last build at `localhost:4330` |
| `npm run lighthouse` | Score every page on mobile and desktop |
| `npm run deploy:firebase` | Test, then publish to Firebase from this computer |
| `npm run check:release` | Stop if a fact is unconfirmed or private contact details slipped in |

## Project structure

```
src/data/        Every fact shown on the site; null means "not confirmed yet"
src/pages/       Home, case studies, template demos and the resume source
src/components/  Diagrams, status labels and photos
scripts/         Resume PDF, Lighthouse and release checks
tests/           Unit, browser and accessibility tests
docs/            Release checklist
```

## Publishing

Every push to `main` is scanned for secrets and fully tested. If everything passes, the same build is published to GitHub Pages and Firebase Hosting. Search engines are pointed to the GitHub address. See the [release checklist](docs/release-checklist.md).

## Credits

Fonts: Barlow, Baloo 2, Mukta and Overpass (SIL Open Font License). Demo photos: Pexels. The businesses in the template demos are invented.
