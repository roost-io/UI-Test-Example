import { BasePage } from './BasePage.js';

export class MortgageRequestPage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);
    // ============ SECTION: RADIO BUTTONS ============
    this.transactionTypeRadio = page.getByRole('radio', { name: 'משכנתא לקניית דירה או בית קרקע' });
    this.transactionTimingRadio = page.getByRole('radio', { name: 'יותר מ-3 חודשים' });
    this.propertyTypeRadio = page.getByRole('radio', { name: 'דירה חדשה מקבלן' });
    this.purchasePurposeRadio = page.getByRole('radio', { name: 'דירה יחידה' });
    this.priceProgramRadioNo = page.getByRole('radio', { name: 'לא' });
    this.onlyMeRadio = page.getByRole('radio', { name: 'רק אני' });

    // ============ SECTION: BUTTONS ============
    this.nextButton = page.getByRole('button', { name: 'קדימה' });
    this.continueButton = page.getByRole('button', { name: 'המשך' });

    // ============ SECTION: COMBOBOX / AUTOCOMPLETE ============
    this.cityCombobox = page.getByRole('combobox', { name: 'עיר/יישוב' });
    this.citySuggestionOption = page.getByRole('option', { name: 'אחיסמך' });

    // ============ SECTION: TEXT INPUTS ============
    this.propertyPriceInput = page.getByRole('textbox', { name: 'כאן כותבים את הסכום' });
    this.netIncomeInput = page.getByRole('textbox', { name: 'ממוצע נטו חודשי' });
    this.firstNameInput = page.getByRole('textbox', { name: 'שם פרטי' });
    this.lastNameInput = page.getByRole('textbox', { name: 'שם משפחה' });
    this.idNumberInput = page.getByRole('textbox', { name: 'מספר תעודת זהות' });
    this.dobInput = page.getByRole('textbox', { name: 'תאריך לידה' });
    this.phoneInput = page.getByRole('textbox', { name: 'טלפון נייד' });
    this.emailInput = page.getByRole('textbox', { name: 'מייל' });

    // ============ SECTION: CHECKBOXES ============
    this.noCommitmentsCheckbox = page.getByRole('checkbox', { name: 'אין לי כרגע התחייבויות' });
    this.consentCheckbox = page.getByRole('checkbox', { name: 'סימון V' });
  }

  // ============ METHODS ============
  async selectTransactionType(timeout = 30000) {
    await this.transactionTypeRadio.waitFor({ timeout });
    await this.transactionTypeRadio.click({ timeout });
    return this;
  }

  async clickNext(timeout = 30000) {
    await this.nextButton.waitFor({ timeout });
    await this.nextButton.click({ timeout });
    return this;
  }

  async selectTransactionTiming(timeout = 30000) {
    await this.transactionTimingRadio.waitFor({ timeout });
    await this.transactionTimingRadio.click({ timeout });
    return this;
  }

  async selectPropertyType(timeout = 30000) {
    await this.propertyTypeRadio.waitFor({ timeout });
    await this.propertyTypeRadio.click({ timeout });
    return this;
  }

  async clickContinue(timeout = 30000) {
    await this.continueButton.waitFor({ timeout });
    // Diagnostic logging for overlay and button
    const overlayLocator = this.page.locator('.MuiBackdrop-root-25.ft--theme--Modal--bd.visible');
    const overlayCount = await overlayLocator.count();
    const overlayVisible = overlayCount > 0 ? await overlayLocator.first().isVisible().catch(() => false) : false;
    const overlayCss = overlayCount > 0 ? await overlayLocator.first().evaluate(el => el.style.cssText) : 'none';
    const btnVisible = await this.continueButton.isVisible().catch(() => false);
    const btnEnabled = await this.continueButton.isEnabled().catch(() => false);
    console.log('[DEBUG] Overlay count:', overlayCount, 'Visible:', overlayVisible, 'CSS:', overlayCss);
    console.log('[DEBUG] Continue button - visible:', btnVisible, 'enabled:', btnEnabled);
    // Try clicking overlay backdrop
    if (overlayCount > 0 && overlayVisible) {
      await overlayLocator.first().click({ timeout: 2000 }).catch(() => {});
      await this.page.waitForTimeout(500);
      // Re-log after click
      const overlayCount2 = await overlayLocator.count();
      const overlayVisible2 = overlayCount2 > 0 ? await overlayLocator.first().isVisible().catch(() => false) : false;
      const overlayCss2 = overlayCount2 > 0 ? await overlayLocator.first().evaluate(el => el.style.cssText) : 'none';
      console.log('[DEBUG] Overlay count after click:', overlayCount2, 'Visible:', overlayVisible2, 'CSS:', overlayCss2);
    }
    // Try removal as fallback
    await this.page.evaluate(() => {
      document.querySelectorAll('.MuiBackdrop-root-25.ft--theme--Modal--bd.visible').forEach(el => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    });
    // Log overlay count after removal
    const overlayCount3 = await overlayLocator.count();
    const overlayVisible3 = overlayCount3 > 0 ? await overlayLocator.first().isVisible().catch(() => false) : false;
    const overlayCss3 = overlayCount3 > 0 ? await overlayLocator.first().evaluate(el => el.style.cssText) : 'none';
    console.log('[DEBUG] Overlay count after rm:', overlayCount3, 'Visible:', overlayVisible3, 'CSS:', overlayCss3);
    // Now try continue button click
    await this.continueButton.click({ timeout });
    return this;
  }

  async selectPurchasePurpose(timeout = 30000) {
    await this.purchasePurposeRadio.waitFor({ timeout });
    await this.purchasePurposeRadio.click({ timeout });
    return this;
  }

  async inputCity(city = 'אחיסמך', timeout = 30000) {
    await this.cityCombobox.waitFor({ timeout });
    await this.cityCombobox.fill(city, { timeout });
    await this.citySuggestionOption.waitFor({ timeout });
    await this.citySuggestionOption.click({ timeout });
    return this;
  }

  async selectPriceProgramOption(timeout = 30000) {
    await this.priceProgramRadioNo.waitFor({ timeout });
    await this.priceProgramRadioNo.click({ timeout });
    return this;
  }

  async inputPropertyPrice(value, timeout = 30000) {
    await this.propertyPriceInput.waitFor({ timeout });
    await this.propertyPriceInput.fill(value, { timeout });
    return this;
  }

  async selectMortgagee(timeout = 30000) {
    await this.onlyMeRadio.waitFor({ timeout });
    await this.onlyMeRadio.click({ timeout });
    return this;
  }

  async inputNetIncome(value, timeout = 30000) {
    await this.netIncomeInput.waitFor({ timeout });
    await this.netIncomeInput.fill(value, { timeout });
    return this;
  }

  async checkNoCommitments(timeout = 30000) {
    await this.noCommitmentsCheckbox.waitFor({ timeout });
    await this.noCommitmentsCheckbox.check({ timeout });
    return this;
  }

  async inputFirstName(value, timeout = 30000) {
    await this.firstNameInput.waitFor({ timeout });
    await this.firstNameInput.fill(value, { timeout });
    return this;
  }

  async inputLastName(value, timeout = 30000) {
    await this.lastNameInput.waitFor({ timeout });
    await this.lastNameInput.fill(value, { timeout });
    return this;
  }
  async inputIdNumber(value, timeout = 30000) {
    await this.idNumberInput.waitFor({ timeout });
    await this.idNumberInput.fill(value, { timeout });
    return this;
  }
  async inputDateOfBirth(value, timeout = 30000) {
    await this.dobInput.waitFor({ timeout });
    await this.dobInput.fill(value, { timeout });
    return this;
  }

  async inputPhoneNumber(value, timeout = 30000) {
    await this.phoneInput.waitFor({ timeout });
    await this.phoneInput.fill(value, { timeout });
    return this;
  }
  async inputEmail(value, timeout = 30000) {
    await this.emailInput.waitFor({ timeout });
    await this.emailInput.fill(value, { timeout });
    return this;
  }

  async checkConsent(timeout = 30000) {
    await this.consentCheckbox.waitFor({ timeout });
    await this.consentCheckbox.check({ timeout });
    return this;
  }
}
