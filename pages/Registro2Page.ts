import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUTS } from '../config/constants';

export class Registro2Page extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async fillLocation() {
    await this.page.waitForSelector('text=Step 2: Add your address', { timeout: TIMEOUTS.navigation });

    // Pequeña espera para estabilidad del autocompletado
    await this.page.waitForTimeout(500);

    // Validación inteligente: si ya existe el país puesto, no tocarlo
    try {
      // 1) <select id="country"> con valor
      const countrySelect = this.page.locator('#country');
      if (await countrySelect.count() && await countrySelect.isVisible()) {
        const value = await countrySelect.inputValue();
        if (!value || value.trim() === '') {
          await countrySelect.selectOption({ label: 'Colombia' });
        }
      } else {
        // 2) input autocompletado con id #countryInput o name=country
        const countryInput = this.page.locator('#countryInput, input[name="country"]');
        if (await countryInput.count() && await countryInput.isVisible()) {
          const val = (await countryInput.inputValue()).trim();
          if (!val) {
            await countryInput.fill('Colombia');
            // si hay autocompletado, esperar opciones y presionar Enter
            try {
              const suggestion = this.page.locator('.ui-select-choices-row', { hasText: 'Colombia' }).first();
              if (await suggestion.count()) {
                await suggestion.click();
              } else {
                await countryInput.press('Enter');
              }
            } catch {}
          }
        } else {
          // 3) fallback dropdown custom
          const countryToggle = this.page.locator('span.ui-select-toggle[aria-label*="Select a country"]').first();
          if (await countryToggle.count() && await countryToggle.isVisible()) {
            // comprobar si ya hay texto seleccionado
            const selectedText = await countryToggle.textContent();
            if (!selectedText || !selectedText.includes('Colombia')) {
              await countryToggle.click();
              await this.page.waitForSelector('.ui-select-choices:not(.ng-hide)', { state: 'visible' });
              await this.page.locator('.ui-select-choices-row', { hasText: 'Colombia' }).first().click();
            }
          }
        }
      }
    } catch (e) {
      console.warn('No se pudo validar/seleccionar el país Colombia automáticamente:', e);
    }

    const nextBtn = this.page.getByRole('button', { name: 'Next: Devices' });
    // Asegurar visibilidad y que esté habilitado
    await nextBtn.scrollIntoViewIfNeeded();
    await expect(nextBtn).toBeVisible({ timeout: TIMEOUTS.element });
    await expect(nextBtn).toBeEnabled({ timeout: TIMEOUTS.element });

    const step3Locator = this.page.locator('text=Step 3: Tell us about your devices');

    const tryClickAndWait = async (clickOptions?: Parameters<typeof nextBtn.click>[0]) => {
      // Intentar click y esperar un poco si aparece el step3
      try {
        await Promise.all([
          // start waiting but don't fail the Promise.all if wait rejects quickly
          this.page.waitForSelector('text=Step 3: Tell us about your devices', { timeout: 8000 }).catch(() => null),
          nextBtn.click(clickOptions),
        ]);
      } catch {}
      return await step3Locator.isVisible();
    };

    let ok = await tryClickAndWait();
    if (!ok) {
      // reintento normal
      await this.page.waitForTimeout(500);
      ok = await tryClickAndWait();
    }
    if (!ok) {
      // intento forzado como último recurso
      try {
        await nextBtn.click({ force: true });
        ok = await step3Locator.waitFor({ state: 'visible', timeout: TIMEOUTS.navigation }).then(() => true).catch(() => false);
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      // captura para depuración y lanzar error claro
      const file = `failure_step3_${Date.now()}.png`;
      await this.page.screenshot({ path: file, fullPage: true });
      throw new Error(`No apareció "Step 3: Tell us about your devices" tras clicar Next. Captura: ${file}`);
    }

    await expect(step3Locator).toBeVisible({ timeout: TIMEOUTS.element });
  }
}

