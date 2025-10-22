import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { Registro1Page } from '../pages/Registro1page';
import { Registro2Page } from '../pages/Registro2Page';
import { Registro3Page } from '../pages/Registro3Page';
import { Registro4Page } from '../pages/Registro4Page';
import data from '../utils/testData.json';

test('Flujo completo de registro en Utest', async ({ page }) => {
  const home = new HomePage(page);
  const step1 = new Registro1Page(page);
  const step2 = new Registro2Page(page);
  const step3 = new Registro3Page(page);
  const step4 = new Registro4Page(page);

  await home.navigate();
  // Aceptar cookies antes de cualquier otra acción
  await home.acceptCookies();
  await home.clickJoinNow();

  await step1.fillBasicInfo(data);
  await step2.fillLocation();
  await step3.fillDevices();
  await step4.completeRegistration(data);

  // Verificación final
  await page.getByText('We are excited that you have found your way to uTest').click();
});

