import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUTS } from '../config/constants';

export class Registro4Page extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async completeRegistration(data: any) {
    await this.page.waitForSelector('text=Step 4: The last step', { timeout: TIMEOUTS.navigation });

    await this.page.fill('#password', data.password);
    await this.page.fill('#confirmPassword', data.password);

    await this.page.check('#termOfUse');
    await this.page.check('#privacySetting');

    const completeBtn = this.page.getByRole('button', { name: 'Complete Setup' });
    await expect(completeBtn).toBeEnabled({ timeout: TIMEOUTS.action });

    await Promise.all([
      this.page.waitForSelector('text=We are excited that you have found your way to uTest', { timeout: TIMEOUTS.navigation }),
      completeBtn.click(),
    ]);
  }
}
