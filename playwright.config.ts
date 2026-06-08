import { defineConfig } from '@playwright/test';

const config = defineConfig({
  testDir: './src/tests',
  timeout: 10000,
  retries: 0,
  workers: 1,
  reporter: [
    ['html'],
    ['list']
  ],
  use: {
    baseURL: 'https://executeautomation.github.io/mcp-playwright/docs/intro', // Cambiar según la aplicación a probar
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // WebKit in Docker/K8s can reject some TLS certs; allow for CI
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'Chrome',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'Firefox',
      use: {
        browserName: 'firefox',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'Safari',
      use: {
        browserName: 'webkit',
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});

export default config; 