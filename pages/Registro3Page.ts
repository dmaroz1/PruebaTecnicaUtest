import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUTS } from '../config/constants';

export class Registro3Page extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async fillDevices() {
    await this.page.waitForSelector('text=Step 3: Tell us about your devices', { timeout: TIMEOUTS.navigation });

    const brandToggle = this.page.locator('span.ui-select-toggle[aria-label*="Select Brand"]').first();
    await expect(brandToggle).toBeVisible({ timeout: TIMEOUTS.element });
    await brandToggle.click();
    await this.page.waitForSelector('.ui-select-choices:not(.ng-hide)', { state: 'visible' });
    await this.page.locator('.ui-select-choices-row', { hasText: 'Apple' }).first().click();

    const modelToggle = this.page.locator('span.ui-select-toggle[aria-label*="Select a Model"]').first();
    await expect(modelToggle).toBeVisible({ timeout: TIMEOUTS.element });
    await modelToggle.click();
    await this.page.waitForSelector('.ui-select-choices:not(.ng-hide)', { state: 'visible' });
    await this.page.locator('.ui-select-choices-row', { hasText: 'iPhone 17' }).first().click();

    const nextBtn = this.page.getByRole('button', { name: 'Next: Last Step' });
    await expect(nextBtn).toBeEnabled({ timeout: TIMEOUTS.action });

    await Promise.all([
      this.page.waitForSelector('text=Step 4: The last step', { timeout: TIMEOUTS.navigation }),
      nextBtn.click(),
    ]);
  }
}
