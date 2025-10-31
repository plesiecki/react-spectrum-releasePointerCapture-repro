import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          include: ['test.spec.tsx'],
          name: 'browser-tests',
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: true,
            provider: playwright({}),
            instances: [
              { browser: 'firefox' },
            ],
          },
        },
      }],
  },
});
