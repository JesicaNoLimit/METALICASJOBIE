import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testIgnore: ['**/accessibility/**'],
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: 'list',
  grepInvert: /captures|visual evidence/i,
  use: {
    baseURL: 'http://127.0.0.1:4397',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4397' },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], baseURL: 'http://127.0.0.1:4397' },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], baseURL: 'http://127.0.0.1:4397' },
    },
  ],
});
