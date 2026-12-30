// Prints the built /resume/ page to dist/resume.pdf.
import { preview } from 'astro';
import { chromium } from '@playwright/test';

const server = await preview({ root: '.', server: { port: 4331 }, logLevel: 'error' });
// Windows uses the installed Edge; the pipeline image has its own Chromium.
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'msedge' });
try {
  const page = await browser.newPage();
  await page.goto('http://localhost:4331/resume/', { waitUntil: 'networkidle' });
  await page.pdf({ path: 'dist/resume.pdf', preferCSSPageSize: true, tagged: true });
  console.log('Wrote dist/resume.pdf');
} finally {
  await browser.close();
  await server.stop();
}
