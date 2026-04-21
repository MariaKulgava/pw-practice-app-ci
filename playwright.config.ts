import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';

import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig<TestOptions>({
  // timeout: 10000,
  // globalTimeout: 60000,
  expect: {
    timeout: 2000,
    toMatchSnapshot: { maxDiffPixels: 50 }
  },
  retries: 1,
  // reporter: 'html',
  // reporter: 'list',
  reporter: [
    process.env.CI ? ["dot"] : ["list"],
    [
      "@argos-ci/playwright/reporter",
      {
        // Upload to Argos on CI only.
        uploadToArgos: !!process.env.CI,

      },
    ],
    ['json', { outputFile: 'test-results/test-results.json' }],
    ['junit', { outputFile: 'test-results/test-results.xml' }],
    // ['allure-playwright'],
    ['html']
  ],

  use: {
    // baseURL: 'http://localhost:4200/',
    globalsQaURL: 'https://www.globalsqa.com/demo-site/draganddrop/',
    baseURL: process.env.DEV == '1' ? 'http://localhost:4201/'
      : process.env.STAGE == '1' ? 'http://localhost:4202/'
        : 'http://localhost:4200/',

    trace: 'on-first-retry',
    screenshot: "only-on-failure",
    // actionTimeout: 5000,
    // navigationTimeout: 5000,
    video: {
      mode: 'off',
      size: { width: 1920, height: 1080 }
    }
  },

  projects: [
    // {
    //   name: 'dev',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     baseURL: 'http://localhost:4201/'
    //   },
    // },
    {
      name: 'chromium',
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        video: {
          mode: 'on',
          size: { width: 1920, height: 1080 }
        }
      },
    },
    {
      name: 'pageObjectFullScreen',
      testMatch: 'usePageObject.spec.ts',
      use: {
        viewport: { width: 1920, height: 1080 }
      },
    },
    {
      name: 'mobile',
      testMatch: 'testMobile.spec.ts',
      use: {
        ...devices['iPhone 13 Pro'],
        // viewport: { width: 414, height: 800 }
      }
    }],

  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200/',
    timeout: 120000
  }
});
