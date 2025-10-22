import { Page } from '@playwright/test';
import { TIMEOUTS } from '../config/constants';

export abstract class BasePage {
  constructor(protected page: Page) {}

  protected async waitVisible(selector: string, timeout = TIMEOUTS.element) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  protected async clickAndWaitFor(selector: string, waitForSelector: string, timeout = TIMEOUTS.navigation) {
    await Promise.all([
      this.page.waitForSelector(waitForSelector, { timeout }),
      this.page.click(selector),
    ]);
  }

 async acceptCookies(waitMs = 15000) {
    const cookiesButton = this.page.locator('button:has-text("Accept All Cookies")');
    if (await cookiesButton.isVisible()) {
      await cookiesButton.click();
      // esperar que se cierre/quede fuera del DOM para evitar overlays
      try {
        await cookiesButton.waitFor({ state: 'detached', timeout: TIMEOUTS.navigation });
      } catch {
        // si no se desmonta, esperar un poco más
        await this.page.waitForLoadState('networkidle');
      }
      if (waitMs > 0) await this.page.waitForTimeout(waitMs);
    }
  }
}
