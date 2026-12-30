type Colors = { primary: string; accent: string; ink: string };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/** White or ink, whichever is easier to read on this colour. */
export const textOn = (background: string, ink: string) => (contrast(background, '#ffffff') >= contrast(background, ink) ? '#ffffff' : ink);

export const brandStyle = ({ primary, accent, ink }: Colors) =>
  `--primary:${primary};--on-primary:${textOn(primary, ink)};--accent:${accent};--on-accent:${textOn(accent, ink)};--ink:${ink};--accent-text:${contrast(accent, '#ffffff') >= 4.5 ? accent : ink}`;

export const brandIcon = (name: string, { primary, ink }: Colors) =>
  'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${primary}"/><text x="32" y="46" font-family="Arial" font-weight="700" font-size="40" text-anchor="middle" fill="${textOn(primary, ink)}">${name[0]}</text></svg>`);

export const cash = (n: number) => '$' + n.toLocaleString('en-CA');
export const withTax = (n: number, percent: number) => '$' + (Math.round(n * (100 + percent)) / 100).toLocaleString('en-CA', { minimumFractionDigits: 2 });
