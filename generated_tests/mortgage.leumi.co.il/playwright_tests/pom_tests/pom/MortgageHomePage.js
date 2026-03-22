/*
 * MortgageHomePage.js
 * Page Object Model for https://mortgage.leumi.co.il/minisite/mortgage
 * ES Module syntax enforced.
 */

import { BasePage } from './BasePage.js';

export class MortgageHomePage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);
    // Selector for the key interactive link 'עושים את הצעד הראשון לדירה'
    // Primary selector: text=עושים את הצעד הראשון לדירה
    // Alternative selectors:
    // 1. page.getByText('עושים את הצעד הראשון לדירה')
    // 2. page.locator("a:has-text('עושים את הצעד הראשון לדירה')")
    // 3. page.locator("[href*='first-step']")
    // 4. page.locator(".homepage-link")
    // 5. page.locator(".main-action-link")
    this._firstStepLinkSelector = "text=עושים את הצעד הראשון לדירה";
  }

  /**
   * Navigates to the homepage with explicit timeout.
   * @returns {Promise<this>}
   */
  async navigateToHome() {
    await this.goto('https://mortgage.leumi.co.il/minisite/mortgage', 60000);
    return this;
  }

  /**
   * Waits for the key interactive link to appear.
   * @returns {Promise<this>}
   */
  async waitForFirstStepLink() {
    await this.waitForSelector(this._firstStepLinkSelector, 30000);
    return this;
  }

  /**
   * Reloads the homepage and waits for the key link.
   * @returns {Promise<this>}
   */
  async reloadAndWaitForFirstStepLink() {
    await this.reload(60000);
    await this.waitForSelector(this._firstStepLinkSelector, 30000);
    return this;
  }

  /**
   * Checks if the key interactive link is visible.
   * @returns {Promise<boolean>}
   */
  async isFirstStepLinkVisible() {
    const link = await this.page.$(this._firstStepLinkSelector);
    return !!link;
  }

  /**
   * Throws an error to fail gracefully if the site is inaccessible.
   * @param {string} message
   * @returns {Promise<never>}
   */
  async failIfInaccessible(message = 'Site is inaccessible: key interactive element not found.') {
    throw new Error(message);
  }
}
