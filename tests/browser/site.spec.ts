import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/work/ledgerlabs/', '/work/trading-workstation/', '/work/websites/', '/resume/', '/404.html', '/demos/restaurant/', '/demos/driving-school/'];

for (const path of pages) {
  test(`${path} works and is accessible`, async ({ page }) => {
    const errors: string[] = [];
    const outside: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', (r) => { if (!/^(http:\/\/localhost|data:)/.test(r.url())) outside.push(r.url()); });
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, 'page must not scroll sideways').toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    expect(errors).toEqual([]);
    expect(outside, 'pages load nothing from other sites').toEqual([]);
  });

  test(`${path} does not jump around while loading`, async ({ page }) => {
    await page.addInitScript(() => {
      (window as any).shift = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) (window as any).shift += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(await page.evaluate(() => (window as any).shift)).toBeLessThan(0.02);
    const unsized = await page.locator('img:not([width]), img:not([height]), img:not([alt])').count();
    expect(unsized, 'every image has a size and a description').toBe(0);
  });
}

test('search engines see the right pages', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  const titles = new Set<string>();
  for (const path of ['/', '/work/ledgerlabs/', '/work/trading-workstation/', '/work/websites/']) {
    await page.goto(path);
    const address = `https://anujmodi.github.io${path}`;
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', address);
    await expect(page.locator('meta[name=robots]')).toHaveCount(0);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{40,}/);
    expect(sitemap).toContain(`<loc>${address}</loc>`);
    titles.add(await page.title());
  }
  expect(titles.size, 'titles are unique').toBe(4);
  for (const path of ['/demos/restaurant/', '/demos/driving-school/', '/resume/']) {
    await page.goto(path);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
    expect(sitemap).not.toContain(path);
  }
  expect(await (await request.get('/robots.txt')).text()).toContain('sitemap-index.xml');
  await page.goto('/');
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data.mainEntity).toMatchObject({ '@type': 'Person', name: 'Anuj Modi' });
});

test('every internal link leads somewhere', async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) links.add(href);
  }
  for (const href of links) {
    const [path, id] = href.split('#');
    const response = await request.get(path || '/');
    expect(response.status(), href).toBe(200);
    if (id) expect(await response.text(), href).toContain(`id="${id}"`);
  }
});

test('the current position is visible without scrolling', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.block .wide')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.block .wide')).toContainText('CIBC');
});

test('the resume downloads as a PDF', async ({ request }) => {
  const response = await request.get('/resume.pdf');
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('the home page says what work I take on and how to reach me', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Open to freelance and consulting')).toHaveCount(2);
  await page.getByRole('link', { name: 'Contact me' }).click();
  await expect(page.locator('#contact').getByRole('link', { name: 'Email me' })).toBeInViewport();
  await expect(page.locator('#contact').getByRole('link', { name: 'Email me' })).toHaveAttribute('href', /^mailto:.+@/);
});

test('keyboard users can skip to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});

for (const demo of ['/demos/restaurant/', '/demos/driving-school/']) {
  test(`${demo} says the business is invented and its call buttons do nothing`, async ({ page }) => {
    await page.goto(demo);
    await expect(page.getByText('This business is invented.', { exact: false }).first()).toBeVisible();
    expect(await page.locator('a[href^="tel:"], a[href*="google.com/maps"], a[href*="wa.me"], iframe').count()).toBe(0);
    await page.locator('[data-demo]:visible').first().click();
    await expect(page.locator('#toast')).toContainText('invented');
  });
}

test('the catering form confirms without sending anything', async ({ page }) => {
  await page.goto('/demos/restaurant/');
  const sent: string[] = [];
  page.on('request', (r) => { if (r.method() !== 'GET') sent.push(r.url()); });
  await page.fill('[name=name]', 'Test Person');
  await page.fill('[name=phone]', '416-555-0100');
  await page.fill('[name=date]', '2099-01-15');
  await page.fill('[name=people]', '20');
  await page.getByRole('button', { name: 'Request a call back' }).click();
  await expect(page.locator('#done')).toContainText('nothing was sent');
  expect(sent).toEqual([]);
});

test('home page shows both live websites under Other work', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#other-work');
  await expect(section.getByRole('link', { name: 'Carrollton Periodontics' })).toHaveAttribute('href', 'https://www.carrolltonperio.com/');
  await expect(section.getByRole('link', { name: 'Government Medical College, Bhavnagar' })).toHaveAttribute('href', 'https://gmcbhavnagar.edu.in/');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Other work' })).toBeVisible();
});
