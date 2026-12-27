import { expect, test } from '@playwright/test';

async function finishDoorQuote(page: import('@playwright/test').Page) {
  const service = page.locator('[name="serviceId"][value="doors-windows"]');
  if (!(await service.isChecked())) await service.check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('2');
  await page.locator('#dimensionsUndecided').check();
  await page
    .locator('#description')
    .fill('Solicitud ficticia para comprobar el recorrido integrado.');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta solicitud no se enviará/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: /Revisar solicitud/ }).click();
  await expect(page.locator('.quote-wizard--result')).toBeVisible();
  await expect(
    page.getByText(/No se ha enviado ni recibido ninguna solicitud/),
  ).toBeVisible();
}

test('integrated general visitor journey reaches the simulated quote result', async ({
  page,
}) => {
  await page.goto('/');
  const primaryNav = page.getByRole('navigation', {
    name: 'Navegación principal',
  });
  await primaryNav.getByRole('link', { name: 'Nosotros', exact: true }).click();
  await primaryNav
    .getByRole('link', { name: 'Servicios', exact: true })
    .click();
  await page.locator('.service-editorial__copy .text-link').first().click();
  await page.locator('.service-detail-hero a.button').click();
  await expect(page).toHaveURL(/\/presupuesto\/\?serviceId=doors-windows$/);
  await finishDoorQuote(page);
});

test('integrated portfolio visitor filters, opens the gallery and submits a project-context simulation', async ({
  page,
}) => {
  await page.goto('/trabajos/');
  await page.locator('[data-filter="railings-stairs"]').click();
  await page.locator('[data-project-card] a').first().click();
  const opener = page.locator('[data-gallery-open]').nth(1);
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-gallery-dialog]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  await page.locator('.project-detail a[href*="projectId="]').first().click();
  await expect(page.locator('.quote-reference')).toBeVisible();
  await page.locator('[name="serviceId"][value="railings-stairs"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('railing');
  await page.locator('#dimensionsUndecided').check();
  await page
    .locator('#description')
    .fill('Solicitud ficticia vinculada a un concepto de portfolio.');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('portfolio@example.invalid');
  await page.getByLabel(/Entiendo que esta solicitud no se enviará/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: /Revisar solicitud/ }).click();
  await expect(page.locator('.quote-wizard--result')).toBeVisible();
});

test('integrated contact FAQ route keeps privacy copy and starts the same configurator', async ({
  page,
}) => {
  await page.goto('/contacto/');
  const faq = page.locator('details').first();
  await faq.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(faq).toHaveAttribute('open', '');
  await page
    .getByRole('link', { name: /Comenzar|configurador/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/presupuesto\/$/);
  await finishDoorQuote(page);
});

test('representative routes reflow without horizontal overflow at all target widths', async ({
  page,
}) => {
  const widths = [320, 390, 768, 1024, 1440, 1920];
  const routes = [
    '/',
    '/gl/servizos/',
    '/en/services/doors-windows/',
    '/trabajos/',
    '/gl/traballos/escaleira-suspendida/',
    '/presupuesto/',
    '/en/contact/',
    '/gl/legal/',
  ];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(dimensions.document, `${route} at ${width}px`).toBeLessThanOrEqual(
        dimensions.viewport,
      );
    }
  }
});

test('mobile navigation and locale alternatives remain usable without JavaScript', async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    baseURL: testInfo.project.use.baseURL as string,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('/nosotros/');
  await expect(
    page.getByRole('navigation', { name: 'Navegación principal' }),
  ).toBeVisible();
  await expect(page.locator('[data-menu-toggle]')).toBeHidden();
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute(
    'href',
    '/en/about/',
  );
  await expect(
    page.getByText('Se utiliza la preferencia de apariencia del sistema.'),
  ).toBeVisible();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await context.close();
});

test('visual evidence: integrated routes across locales, themes and representative viewports', async ({
  page,
}) => {
  test.setTimeout(120_000);
  const cases = [
    {
      file: 'home-desktop-es-light.png',
      route: '/',
      width: 1920,
      height: 1080,
      theme: 'light',
    },
    {
      file: 'about-desktop-es-dark.png',
      route: '/nosotros/',
      width: 1920,
      height: 1080,
      theme: 'dark',
    },
    {
      file: 'services-desktop-gl-light.png',
      route: '/gl/servizos/',
      width: 1920,
      height: 1080,
      theme: 'light',
    },
    {
      file: 'service-detail-desktop-en-dark.png',
      route: '/en/services/doors-windows/',
      width: 1920,
      height: 1080,
      theme: 'dark',
    },
    {
      file: 'portfolio-tablet-es-light.png',
      route: '/trabajos/',
      width: 768,
      height: 1024,
      theme: 'light',
    },
    {
      file: 'project-detail-tablet-gl-dark.png',
      route: '/gl/traballos/escaleira-suspendida/',
      width: 768,
      height: 1024,
      theme: 'dark',
    },
    {
      file: 'quote-mobile-es-dark.png',
      route: '/presupuesto/',
      width: 390,
      height: 844,
      theme: 'dark',
    },
    {
      file: 'contact-mobile-en-light.png',
      route: '/en/contact/',
      width: 390,
      height: 844,
      theme: 'light',
    },
    {
      file: 'legal-desktop-en-dark.png',
      route: '/en/legal/',
      width: 1440,
      height: 900,
      theme: 'dark',
    },
  ];
  for (const item of cases) {
    await page.setViewportSize({ width: item.width, height: item.height });
    await page.goto(item.route);
    if (item.width <= 768) await page.locator('[data-menu-toggle]').click();
    await page.locator(`[data-theme-choice="${item.theme}"]`).click();
    if (item.width <= 768) await page.locator('[data-menu-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme',
      item.theme,
    );
    await page.screenshot({
      path: `docs/professional-v2/screenshots/phase-4-7-1/${item.file}`,
      fullPage: true,
      animations: 'disabled',
    });
  }
});
