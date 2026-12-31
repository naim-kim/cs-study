import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4322/cs-study/' },
  webServer: { command: 'npx astro preview --port 4322', url: 'http://localhost:4322/cs-study/', reuseExistingServer: true },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
});
