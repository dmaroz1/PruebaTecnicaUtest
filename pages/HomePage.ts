import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../config/constants';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto('/');
  }

  async clickJoinNow() {
    const joinNow = this.page.locator(SELECTORS.joinNow).first();
    await joinNow.waitFor({ state: 'visible', timeout: 5000 });
    await joinNow.click();
    // esperar navegación o que cargue el formulario
    await this.page.waitForLoadState('networkidle');
  }
}
