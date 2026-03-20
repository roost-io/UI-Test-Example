import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { HomePage } from './pom/HomePage.js';
import { MortgageRequestPage } from './pom/MortgageRequestPage.js';
import { OTPPage } from './pom/OTPPage.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = process.env.BASE_URL || 'https://mortgage.leumi.co.il/minisite/mortgage';
const BASE_HOST_URL = process.env.BASE_HOST_URL || 'https://mortgage.leumi.co.il';
let stepTimeout30 = { timeout: 30000 };

// Utility for debugging: log all visible links on homepage
async function logAllLinks(page) {
  const links = await page.locator('a').all();
  for (let idx = 0; idx < links.length; idx++) {
    const el = links[idx];
    const name = await el.textContent();
    const visible = await el.isVisible();
    const enabled = await el.isEnabled();
    // [DEBUG] Removed console.log
  }
}

test(
  'Discovered Workflow: First-Time Buyer - End-to-End Mortgage Approval Journey',
  { tag: ['@smoke'] },
  async ({ browser }) => {
    // Step 1: Navigate to homepage
    const page = await browser.newPage();
    const homePage = new HomePage(page);
    await homePage.navigateToHomepage();
    await expect(page).toHaveURL('https://mortgage.leumi.co.il/minisite/mortgage');

    // Step 2: Close cookie banner
    await homePage.closeCookieBanner();

    // DEBUG: Wait a bit and log all links
    await page.waitForTimeout(1000);
    await logAllLinks(page);

    // Step 3: Click Start Approval Flow link (opens new tab)
    // Use getByRole('link', { name: ... }) with the exact aria-label as per accessibility tree/screenshot
    let startLinkLocator = page.getByRole('link', { name: 'לחץ להתחלת תהליך לקיחת משכנתא נפתח באתר חיצוני' });
    // If there are multiple identical links, use .first() (Playwright strict mode)
    if (await startLinkLocator.count() > 1) {
      startLinkLocator = startLinkLocator.first();
    }

    // Scroll and verify
    await startLinkLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    const startLinkVisible = await startLinkLocator.isVisible().catch(() => false);
    const startLinkEnabled = await startLinkLocator.isEnabled().catch(() => false);
    // [DEBUG] Removed console.log statements
    if (!startLinkVisible) {
      // [ERROR] Removed console.log statement
    }

    // Click the link and wait for the popup
    const [newTab] = await Promise.all([
      page.waitForEvent('popup', { timeout: 60000 }),
      startLinkLocator.click({ timeout: 30000 })
    ]);

    // Step 4: Switch to new tab for form
    await newTab.bringToFront();
    await expect(newTab).toHaveURL(new RegExp('^https://leumimortgage\.formtitan\.com/ftproject/mortgagerequest.*'));
    const mortgagePage = new MortgageRequestPage(newTab);

    // Step 5: Select 'משכנתא לקניית דירה או בית קרקע' (transaction type)
    await mortgagePage.selectTransactionType(stepTimeout30.timeout);

    // Step 6: Click 'קדימה'
    await mortgagePage.clickNext(stepTimeout30.timeout);

    // Step 7: Select 'יותר מ-3 חודשים' (transaction timing)
    await mortgagePage.selectTransactionTiming(stepTimeout30.timeout);

    // Step 8: Click 'קדימה'
    await mortgagePage.clickNext(stepTimeout30.timeout);

    // Step 9: Select 'דירה חדשה מקבלן' (property type)
    await mortgagePage.selectPropertyType(stepTimeout30.timeout);

    // Step 10: Click 'המשך'
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 11: Select 'דירה יחידה' (purchase purpose)
    await mortgagePage.selectPurchasePurpose(stepTimeout30.timeout);

    // Step 12: Click 'המשך'
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 13: Input city ('אחיסמך'), select from dropdown
    await mortgagePage.inputCity('אחיסמך', stepTimeout30.timeout);

    // Step 15: Click 'המשך'
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 16: Click 'המשך' (skip optional info)
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 17: Select 'לא' for מחיר למשתכן
    await mortgagePage.selectPriceProgramOption(stepTimeout30.timeout);

    // Step 18: Click 'המשך' after מחיר selection
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 19: Input property price (2,000,000)
    await mortgagePage.inputPropertyPrice('2000000', stepTimeout30.timeout);

    // Step 20: Click 'המשך' after price input
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 21: Select 'רק אני' for mortgagee
    await mortgagePage.selectMortgagee(stepTimeout30.timeout);

    // Step 22: Click 'המשך' (0 children)
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 23: Input net income (40,000)
    await mortgagePage.inputNetIncome('40000', stepTimeout30.timeout);

    // Step 24: Click 'המשך' after income input
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 25: Check commitments checkbox
    await mortgagePage.checkNoCommitments(stepTimeout30.timeout);

    // Step 26: Click 'המשך' after commitments
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 27: Input first name (Hebrew only, fallback as required)
    let firstName = process.env.UI_FIRST_NAME || '';
    await mortgagePage.inputFirstName(firstName, stepTimeout30.timeout);

    // Step 28: Input last name
    let lastName = process.env.UI_LAST_NAME || '';
    await mortgagePage.inputLastName(lastName, stepTimeout30.timeout);

    // Step 29: Input ID number
    let idNumber = process.env.UI_ID_NUMBER || '';
    await mortgagePage.inputIdNumber(idNumber, stepTimeout30.timeout);

    // Step 30: Input date of birth
    let dob = process.env.UI_DATE_OF_BIRTH || '';
    await mortgagePage.inputDateOfBirth(dob, stepTimeout30.timeout);

    // Step 31: Click 'המשך' after personal details
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 32: Input phone number
    let phone = process.env.UI_PHONE_NUMBER || '';
    await mortgagePage.inputPhoneNumber(phone, stepTimeout30.timeout);

    // Step 33: Input email address
    let email = process.env.UI_EMAIL || '';
    await mortgagePage.inputEmail(email, stepTimeout30.timeout);

    // Step 34: Check consent checkbox
    await mortgagePage.checkConsent(stepTimeout30.timeout);

    // Step 35: Click 'המשך' after contact info
    await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 36: Click 'המשך' to advance to OTP prompt
    // await mortgagePage.clickContinue(stepTimeout30.timeout);

    // Step 37: OTP page
    const otpPage = new OTPPage(newTab);
    await expect(newTab).toHaveURL(new RegExp('^https://leumimortgage\.formtitan\.com/ftproject/mortgagerequest.*'));
    // Test ends on OTP screen, awaiting user input.
  }
);

