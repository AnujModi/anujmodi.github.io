import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

/** Free fonts, copied from npm packages and served from this site. Fallbacks are size-matched to avoid layout shift. */
const font = (name, cssVariable, pkg, weights) => ({
  name,
  cssVariable,
  provider: fontProviders.local(),
  fallbacks: ['Arial', 'sans-serif'],
  options: {
    variants: weights.map((weight) => ({
      weight,
      style: 'normal',
      src: [`./node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`],
    })),
  },
});

export default defineConfig({
  site: 'https://anujmodi.github.io',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  // Pages marked noindex stay out of the sitemap
  integrations: [sitemap({ filter: (page) => !/\/(demos|resume)\//.test(page) })],
  fonts: [
    font('Barlow Semi Condensed', '--font-barlow-condensed', 'barlow-semi-condensed', [600]),
    font('Barlow', '--font-barlow', 'barlow', [400, 600]),
    font('Baloo 2', '--font-baloo', 'baloo-2', [700]),
    font('Mukta', '--font-mukta', 'mukta', [400, 600, 700]),
    font('Overpass', '--font-overpass', 'overpass', [400, 600, 700, 800]),
  ],
});
