import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e/accessibility',
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: 'list',
  timeout: 45_000,
  use: {
    baseURL: 'http://127.0.0.1:4397',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium-a11y',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4397' },
    },
  ],
});
