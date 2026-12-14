import { browser } from '@wdio/globals';
import { loadEnvironment } from '../../config/env/environment.js';

// Central explicit waits keep timeout and error behavior consistent across pages and components.
export class WaitUtil {
  private static readonly timeouts = loadEnvironment().timeouts;

  static async forDisplayed(
    element: ChainablePromiseElement,
    description: string,
    timeout = this.timeouts.element
  ): Promise<void> {
    await element.waitForDisplayed({
      timeout,
      timeoutMsg: `${description} was not displayed within ${timeout} ms.`
    });
  }

  static async forClickable(
    element: ChainablePromiseElement,
    description: string,
    timeout = this.timeouts.element
  ): Promise<void> {
    await element.waitForClickable({
      timeout,
      timeoutMsg: `${description} was not clickable within ${timeout} ms.`
    });
  }

  static async forDisappeared(
    element: ChainablePromiseElement,
    description: string,
    timeout = this.timeouts.element
  ): Promise<void> {
    await element.waitForDisplayed({
      timeout,
      reverse: true,
      timeoutMsg: `${description} did not disappear within ${timeout} ms.`
    });
  }

  static async forUrlChanged(
    previousUrl: string,
    timeout = this.timeouts.pageLoad
  ): Promise<void> {
    await browser.waitUntil(
      async () => (await browser.getUrl()) !== previousUrl,
      {
        timeout,
        timeoutMsg: `URL did not change from "${previousUrl}" within ${timeout} ms.`
      }
    );
  }

  static async forText(
    element: ChainablePromiseElement,
    expectedText: string,
    description: string,
    timeout = this.timeouts.element
  ): Promise<void> {
    await browser.waitUntil(
      async () => {
        if (!(await element.isExisting())) {
          return false;
        }

        const actualText = await element.getText();
        return actualText.includes(expectedText);
      },
      {
        timeout,
        timeoutMsg: `Text "${expectedText}" did not appear in ${description} within ${timeout} ms.`
      }
    );
  }

  static async forPageLoaded(timeout = this.timeouts.pageLoad): Promise<void> {
    await browser.waitUntil(
      async () => (await browser.execute(() => document.readyState)) === 'complete',
      {
        timeout,
        timeoutMsg: `Page did not reach the complete ready state within ${timeout} ms.`
      }
    );
  }
}
