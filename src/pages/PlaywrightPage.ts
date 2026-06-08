import { Page, Locator, expect } from '@playwright/test';

/**
 * Step decorator for logging test steps
 * @param stepName The name of the step to log
 */
export function step(stepName: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      console.log(`Step: ${stepName}`);
      try {
        const result = await originalMethod.apply(this, args);
        console.log(`✓ Step completed: ${stepName}`);
        return result;
      } catch (error) {
        console.log(`✗ Step failed: ${stepName} - ${error}`);
        throw error;
      }
    };
    return descriptor;
  };
}

/**
 * Action decorator for logging user actions
 * @param actionName The name of the action to log
 */
export function action(actionName: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      console.log(`Action: ${actionName}`);
      try {
        const result = await originalMethod.apply(this, args);
        console.log(`✓ Action completed: ${actionName}`);
        return result;
      } catch (error) {
        console.log(`✗ Action failed: ${actionName} - ${error}`);
        throw error;
      }
    };
    return descriptor;
  };
}

/**
 * Verification decorator for logging assertions
 * @param verificationName The name of the verification to log
 */
export function verification(verificationName: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = async function (...args: any[]) {
      console.log(`Verification: ${verificationName}`);
      try {
        const result = await originalMethod.apply(this, args);
        console.log(`✓ Verification passed: ${verificationName}`);
        return result;
      } catch (error) {
        console.log(`✗ Verification failed: ${verificationName} - ${error}`);
        throw error;
      }
    };
    return descriptor;
  };
}

/**
 * Base page class with decorators for better test step reporting
 * Based on Checkly Playwright examples pattern
 */
export abstract class PlaywrightPage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param url The URL to navigate to
   */
  @step('Navigate to URL')
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for an element to be visible
   * @param selector The element selector
   */
  @step('Wait for element to be visible')
  async waitForElement(selector: string): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }

  /**
   * Click on an element
   * @param selector The element selector
   */
  @action('Click element')
  async click(selector: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.click(selector);
  }

  /**
   * Type text into an element
   * @param selector The element selector
   * @param text The text to type
   */
  @action('Type text')
  async type(selector: string, text: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.fill(selector, text);
  }

  /**
   * Get text from an element
   * @param selector The element selector
   * @returns The text content
   */
  @verification('Get element text')
  async getText(selector: string): Promise<string> {
    await this.waitForElement(selector);
    return await this.page.textContent(selector) || '';
  }

  /**
   * Check if an element is visible
   * @param selector The element selector
   * @returns True if element is visible
   */
  @verification('Check element visibility')
  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  /**
   * Get a locator for an element
   * @param selector The element selector
   * @returns Playwright Locator
   */
  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Wait for page to load
   */
  @step('Wait for page load')
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take a screenshot
   * @param name The name for the screenshot
   */
  @step('Take screenshot')
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Verify URL contains expected path
   * @param expectedPath The expected URL path
   */
  @verification('Verify URL')
  async verifyURL(expectedPath: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedPath));
  }

  /**
   * Verify element text
   * @param selector The element selector
   * @param expectedText The expected text
   */
  @verification('Verify element text')
  async verifyText(selector: string, expectedText: string): Promise<void> {
    const actualText = await this.getText(selector);
    expect(actualText).toBe(expectedText);
  }

  /**
   * Verify element is visible
   * @param selector The element selector
   */
  @verification('Verify element is visible')
  async verifyVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /**
   * Verify element is not visible
   * @param selector The element selector
   */
  @verification('Verify element is not visible')
  async verifyNotVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).not.toBeVisible();
  }
} 