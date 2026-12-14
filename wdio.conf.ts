import 'dotenv/config';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { browser } from '@wdio/globals';
import allure from '@wdio/allure-reporter';
import type { Frameworks } from '@wdio/types';
import { loadEnvironment } from './src/config/env/environment.js';

const environment = loadEnvironment();
const headless = environment.HEADLESS === 'true';

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./tests/**/*.spec.ts'],
  exclude: [],
  suites: {
    smoke: [
      './tests/ui/practice-form/happy-flow.spec.ts',
      './tests/ui/practice-form/unhappy-flow.spec.ts'
    ]
  },
  maxInstances: environment.parallel.maxInstances,
  capabilities: [{
    browserName: 'chrome',
    'goog:chromeOptions': {
      args: headless
        ? ['--headless=new', '--disable-gpu', '--window-size=1920,1080']
        : ['--window-size=1920,1080']
    }
  }],
  logLevel: 'info',
  bail: 0,
  baseUrl: environment.baseUrl.origin,
  waitforTimeout: environment.timeouts.element,
  connectionRetryTimeout: environment.timeouts.webDriverConnection,
  connectionRetryCount: environment.retry.connectionCount,
  specFileRetries: environment.retry.specFileRetries,
  specFileRetriesDelay: environment.retry.specFileRetriesDelay,
  specFileRetriesDeferred: true,
  framework: 'mocha',
  reporters: ['spec', ['allure', {
    outputDir: 'artifacts/allure-results',
    disableWebdriverStepsReporting: true,
    disableWebdriverScreenshotsReporting: false
  }]],
  mochaOpts: {
    ui: 'bdd',
    timeout: environment.timeouts.testExecution
  },
  before: async () => {
    await browser.setTimeout({
      pageLoad: environment.timeouts.pageLoad,
      script: environment.timeouts.script
    });
  },
  // Capture failure evidence once per test and attach it to Allure plus artifacts/screenshots.
  afterTest: async (
    _test: Frameworks.Test,
    _context: unknown,
    { error, passed }: Frameworks.TestResult
  ) => {
    if (!passed) {
      const screenshotDir = 'artifacts/screenshots';
      if (!existsSync(screenshotDir)) mkdirSync(screenshotDir, { recursive: true });

      const name = `${Date.now()}-${error?.name ?? 'failure'}.png`.replace(/[^a-z0-9_.-]/gi, '-');
      const screenshotBrowser = browser as unknown as { takeScreenshot(): Promise<string> };
      const screenshot = await screenshotBrowser.takeScreenshot();
      writeFileSync(join(screenshotDir, name), screenshot, 'base64');
      await allure.addAttachment(
        `Failure screenshot: ${name}`,
        Buffer.from(screenshot, 'base64'),
        'image/png'
      );
    }
  }
};
