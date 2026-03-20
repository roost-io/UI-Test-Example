export class BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Go to a specified URL (with explicit timeout)
   * @param {string} url
   * @param {number} [timeout=60000]
   * @returns {Promise<BasePage>}
   */
  async navigateTo(url, timeout = 60000) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout });
    return this;
  }

  /**
   * Wait for a selector, robustly (default timeout 30s)
   * @param {string} sel
   * @param {number} [timeout=30000]
   * @returns {Promise<void>}
   */
  async waitForSelector(sel, timeout = 30000) {
    await this.page.waitForSelector(sel, { timeout });
  }
}
