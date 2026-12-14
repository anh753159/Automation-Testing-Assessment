import { browser } from '@wdio/globals';
import { loadEnvironment } from '../../config/env/environment.js';
import { WaitUtil } from '../../utils/wait/wait.util.js';

export abstract class BasePage {
  private readonly timeouts = loadEnvironment().timeouts;

  protected constructor(private readonly baseUrl: string) {}

  protected async open(path = '', timeout?: number): Promise<void> {
    await browser.url(this.buildUrl(path));
    await WaitUtil.forPageLoaded(timeout ?? this.timeouts.pageLoad);
  }

  protected async navigateTo(path: string, timeout?: number): Promise<void> {
    await this.open(path, timeout);
  }

  protected async navigateToUrl(url: string, timeout?: number): Promise<void> {
    await browser.url(url);
    await WaitUtil.forPageLoaded(timeout ?? this.timeouts.pageLoad);
  }

  protected async refresh(timeout?: number): Promise<void> {
    await browser.refresh();
    await WaitUtil.forPageLoaded(timeout ?? this.timeouts.pageLoad);
  }

  protected async back(timeout?: number): Promise<void> {
    await browser.back();
    await WaitUtil.forPageLoaded(timeout ?? this.timeouts.pageLoad);
  }

  protected async click(
    element: ChainablePromiseElement,
    description: string,
    timeout?: number
  ): Promise<void> {
    await WaitUtil.forClickable(element, description, timeout ?? this.timeouts.element);

    if (!(await this.isDisplayed(element))) {
      throw new Error(`${description} is not displayed and cannot be clicked.`);
    }

    await element.click();
  }

  protected async setValue(
    element: ChainablePromiseElement,
    value: string,
    description: string,
    timeout?: number
  ): Promise<void> {
    await WaitUtil.forDisplayed(element, description, timeout ?? this.timeouts.element);
    await element.setValue(value);
  }

  protected async getText(
    element: ChainablePromiseElement,
    description: string,
    timeout?: number
  ): Promise<string> {
    await WaitUtil.forDisplayed(element, description, timeout ?? this.timeouts.element);
    return element.getText();
  }

  protected async getAttribute(
    element: ChainablePromiseElement,
    attributeName: string,
    description: string,
    timeout?: number
  ): Promise<string | null> {
    await WaitUtil.forDisplayed(element, description, timeout ?? this.timeouts.element);
    return element.getAttribute(attributeName);
  }

  protected async isDisplayed(
    element: ChainablePromiseElement,
    timeout?: number
  ): Promise<boolean> {
    const resolvedTimeout = timeout ?? this.timeouts.element;

    try {
      await WaitUtil.forDisplayed(element, 'Element', resolvedTimeout);
      return true;
    } catch {
      return false;
    }
  }

  private buildUrl(path: string): string {
    const normalizedBaseUrl = this.baseUrl.replace(/\/$/, '');
    const normalizedPath = path.replace(/^\//, '');

    return normalizedPath
      ? `${normalizedBaseUrl}/${normalizedPath}`
      : normalizedBaseUrl;
  }
}
