import { BasePage } from './BasePage.js';

/**
 * Minimal stub for OTP input screen per scenario (no selectors currently).
 * Tests should implement manual entry guidance, not automation for OTP.
 */
export class OTPPage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);
  }

  // No selectors or actions: manual code entry only
}
