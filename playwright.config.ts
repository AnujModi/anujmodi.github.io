import { defineConfig, devices } from '@playwright/test';

const channel = process.env.CI ? undefined : 'msedge'; // Windows uses the installed Edge
export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4330' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], channel } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel } },
  ],
  webServer: { command: 'npm run preview', url: 'http://localhost:4330', timeout: 30_000, reuseExistingServer: !process.env.CI },
});
