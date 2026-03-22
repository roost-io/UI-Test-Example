/*
 * BasePage.js
 * Common functionality for all page objects.
 * ES Module syntax enforced.
 */

export class BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigates to a given URL with explicit timeout and domcontentloaded event.
   * @param {string} url
   * @param {number} timeoutMs
   * @returns {Promise<void>}
   */
  async goto(url, timeoutMs = 60000) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: timeoutMs });
  }

  /**
   * Reloads the current page with explicit timeout and domcontentloaded event.
   * @param {number} timeoutMs
   * @returns {Promise<void>}
   */
  async reload(timeoutMs = 60000) {
    await this.page.reload({ waitUntil: 'domcontentloaded', timeout: timeoutMs });
  }

  /**
   * Waits for a selector to appear with explicit timeout.
   * @param {string} selector
   * @param {number} timeoutMs
   * @returns {Promise<void>}
   */
  async waitForSelector(selector, timeoutMs = 30000) {
    await this.page.waitForSelector(selector, { timeout: timeoutMs });
  }
}
