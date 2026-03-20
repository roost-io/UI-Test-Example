import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);
    // Cookie banner close button
    // Primary: page.getByRole('button', { name: 'סגור' })
    // Alt: page.getByRole('button', { name: 'סגור', exact: true })
    // Alt: page.getByRole('button', { name: 'סגור' })
    this.cookieCloseBtn = page.getByRole('button', { name: 'סגור' });

    // 'Start Approval Flow' button ("בואו נתחיל") -- use button role, NOT link
    // Primary selector: page.getByRole('button', { name: 'בואו נתחיל' })
    this.startApprovalBtn = page.getByRole('button', { name: 'בואו נתחיל' });
  }

  /**
   * Navigate to homepage and wait for DOM (explicit 60s timeout)
   * @returns {Promise<HomePage>}
   */
  async navigateToHomepage() {
    await this.page.goto('https://mortgage.leumi.co.il/minisite/mortgage', { waitUntil: 'domcontentloaded', timeout: 60000 });
    return this;
  }

  /**
   * Close Cookie Banner (explicit 30s timeout)
   * @returns {Promise<HomePage>}
   */
  async closeCookieBanner() {
    await this.cookieCloseBtn.waitFor({ timeout: 30000 });
    await this.cookieCloseBtn.click({ timeout: 30000 });
    return this;
  }

  /**
   * Click "בואו נתחיל" (Start Approval Flow) (opens new tab) (explicit 30s timeout)
   * @returns {Promise<void>} -- Caller should handle tab context switching
   */
  async startApprovalFlow() {
    await this.startApprovalBtn.waitFor({ timeout: 30000 });
    await this.startApprovalBtn.click({ timeout: 30000 });
  }
}
