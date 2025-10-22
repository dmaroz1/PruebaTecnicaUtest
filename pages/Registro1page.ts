import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUTS } from '../config/constants';

export class Registro1Page extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async fillBasicInfo(data: any) {
    // Cookie handling moved to BasePage.acceptCookies()

    await this.page.fill('#firstName', data.firstName);
    await this.page.fill('#lastName', data.lastName);
    await this.page.fill('#email', data.email);
    await this.page.selectOption('#birthMonth', { label: data.birthMonth });
    await this.page.selectOption('#birthDay', { label: data.birthDay });
    await this.page.selectOption('#birthYear', { label: data.birthYear });

    await expect(this.page.locator('#firstName')).toHaveValue(data.firstName);
    await expect(this.page.locator('#lastName')).toHaveValue(data.lastName);
    await expect(this.page.locator('#email')).toHaveValue(data.email);

    // Reemplazar waitForTimeout por espera explícita si es posible
    await this.page.waitForTimeout(500);

    const nextBtn = this.page.getByRole('button', { name: 'Next: Location' });
    await expect(nextBtn).toBeVisible({ timeout: TIMEOUTS.element });
    await expect(nextBtn).toBeEnabled({ timeout: TIMEOUTS.element });

    await Promise.all([
      this.page.waitForSelector('text=Step 2: Add your address', { timeout: TIMEOUTS.navigation }),
      nextBtn.click(),
    ]);

    await expect(this.page.locator('text=Step 2: Add your address')).toBeVisible({ timeout: TIMEOUTS.element });
  }
}



