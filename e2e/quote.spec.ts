import { expect, test } from '@playwright/test';

async function completeDoorRequest(
  page: import('@playwright/test').Page,
  route = '/presupuesto/',
) {
  await page.goto(route);
  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('2');
  await page.getByLabel('Las dimensiones todavía están por definir').check();
  await page
    .locator('#description')
    .fill(
      'Diseñar una puerta metálica para un espacio interior de demostración.',
    );
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta es una demostración/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();
}

test('all locales render the five-step interactive request with localized labels', async ({
  page,
}) => {
  const routes = [
    {
      path: '/presupuesto/',
      locale: 'es',
      title: 'Configura una solicitud de presupuesto',
    },
    {
      path: '/gl/orzamento/',
      locale: 'gl',
      title: 'Configura unha solicitude de orzamento',
    },
    { path: '/en/quote/', locale: 'en', title: 'Configure a quote request' },
  ];
  for (const route of routes) {
    await page.goto(route.path);
    await expect(page.locator('html')).toHaveAttribute('lang', route.locale);
    await expect(
      page.getByRole('heading', { level: 1, name: route.title }),
    ).toBeVisible();
    await expect(page.locator('[data-quote-wizard]')).toBeVisible();
    await expect(page.locator('.quote-progress li')).toHaveCount(5);
    await expect(page.locator('fieldset legend')).not.toHaveText(
      await page.locator('.quote-wizard__heading p').last().innerText(),
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  }
});

test('without JavaScript the page explains the limitation and hides inactive controls', async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    baseURL: testInfo.project.use.baseURL as string,
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto('/presupuesto/');
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Configura una solicitud de presupuesto',
    }),
  ).toBeVisible();
  await expect(
    page.getByText('El configurador interactivo necesita JavaScript.', {
      exact: false,
    }),
  ).toBeVisible();
  await expect(page.locator('[data-quote-wizard]')).toBeHidden();
  await context.close();
});

test('complete request validates, preserves answers, supports review edits, and clears memory on simulated success', async ({
  page,
}) => {
  await page.goto('/presupuesto/');
  await expect(page.locator('[data-quote-wizard]')).toHaveAttribute(
    'data-dirty',
    'false',
  );
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(page.locator('.quote-error').first()).toBeVisible();
  await expect(page.locator('[name="serviceId"]').first()).toHaveAttribute(
    'aria-invalid',
    'true',
  );

  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(page.locator('#elementType')).toBeVisible();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('2');
  await page.getByLabel('Las dimensiones todavía están por definir').check();
  await page
    .locator('#description')
    .fill(
      'Diseñar una puerta metálica para un espacio interior de demostración.',
    );
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta es una demostración/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(
    page.getByText('Persona Ficticia · demo@example.invalid'),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Editar' }).nth(2).click();
  await expect(page.locator('#description')).toHaveValue(
    'Diseñar una puerta metálica para un espacio interior de demostración.',
  );
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: /Anterior/ }).click();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: /Continuar/ }).click();
  const submit = page.getByRole('button', { name: /Completar simulación/ });
  await submit.click();
  await expect(
    page.getByText(
      'La simulación se ha completado. No se han enviado datos a ninguna empresa.',
    ),
  ).toBeVisible();
  await expect(page.locator('[data-quote-wizard]')).toHaveAttribute(
    'data-dirty',
    'false',
  );
  expect(
    await page.evaluate(() =>
      JSON.stringify({ ...localStorage, ...sessionStorage }),
    ),
  ).not.toContain('demo@example.invalid');
  await expect(page).toHaveURL(/\/presupuesto\/$/);
});

test('conditional fields change for all services and materials are limited by the published service content', async ({
  page,
}) => {
  await page.goto('/presupuesto/');
  const cases = [
    { id: 'doors-windows', expected: 'door', absent: 'flights' },
    { id: 'railings-stairs', expected: 'railing', absent: 'quantity' },
    { id: 'metal-structures', expected: 'pergola', absent: 'interventionType' },
    { id: 'repair-fabrication', expected: 'repair', absent: 'elementType' },
  ];
  for (let index = 0; index < cases.length; index += 1) {
    const item = cases[index];
    await page.goto('/presupuesto/');
    await page.locator(`[name="serviceId"][value="${item.id}"]`).check();
    await page.getByRole('button', { name: /Continuar/ }).click();
    await expect(
      page.locator('[name="materialId"][value="steel"]'),
    ).toBeVisible();
    await expect(
      page.locator('[name="materialId"][value="stainless-steel"]'),
    ).toHaveCount(
      item.id === 'metal-structures' || item.id === 'doors-windows' ? 0 : 1,
    );
    await page.locator('[name="materialId"][value="steel"]').check();
    await page.locator('[name="finishId"][value="matte"]').check();
    await page.getByRole('button', { name: /Continuar/ }).click();
    if (item.id === 'repair-fabrication') {
      await expect(page.locator('#interventionType')).toBeVisible();
      await expect(page.locator('#elementType')).toHaveCount(0);
    } else {
      await expect(page.locator('#elementType')).toBeVisible();
      await expect(page.locator(`#${item.absent}`)).toHaveCount(0);
    }
  }
});

test('context from services and projects is validated; invalid or mismatched parameters safely fall back', async ({
  page,
}) => {
  await page.goto('/presupuesto/?serviceId=railings-stairs');
  await expect(
    page.locator('[name="serviceId"][value="railings-stairs"]'),
  ).toBeChecked();
  await page.goto(
    '/presupuesto/?serviceId=railings-stairs&projectId=suspended-staircase',
  );
  await expect(
    page.getByText('Escalera suspendida', { exact: true }),
  ).toBeVisible();
  await expect(
    page.locator('[name="serviceId"][value="railings-stairs"]'),
  ).toBeChecked();
  await page.goto(
    '/presupuesto/?serviceId=repair-fabrication&projectId=suspended-staircase',
  );
  await expect(page.locator('[name="serviceId"]:checked')).toHaveCount(0);
  await expect(page.locator('.quote-reference')).toHaveCount(0);
  await page.goto(
    '/presupuesto/?serviceId=unknown&projectId=https%3A%2F%2Fexample.invalid',
  );
  await expect(page.locator('[name="serviceId"]:checked')).toHaveCount(0);
  await expect(page.locator('.quote-reference')).toHaveCount(0);
});

test('changing service clears incompatible values and drops the former project reference', async ({
  page,
}) => {
  await page.goto('/presupuesto/');
  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="aluminium"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('window');
  await page
    .locator('#description')
    .fill('General project idea kept after changing the selected service.');
  await page.getByRole('button', { name: /Anterior/ }).click();
  await page.getByRole('button', { name: /Anterior/ }).click();
  await page.locator('[name="serviceId"][value="metal-structures"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(
    page.locator('[name="materialId"][value="aluminium"]'),
  ).not.toBeChecked();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(page.locator('#elementType')).toHaveValue('');
  await expect(page.locator('#description')).toHaveValue(
    'General project idea kept after changing the selected service.',
  );
});

test('contact validation, language-loss confirmation, theme, keyboard focus, and privacy protections work', async ({
  page,
}, testInfo) => {
  const localOrigin = new URL(testInfo.project.use.baseURL as string).origin;
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== localOrigin)
      externalRequests.push(request.url());
  });
  page.on('console', (message) => {
    if (message.type() === 'error') throw new Error(message.text());
  });
  await page.goto('/presupuesto/');
  await page.locator('[name="serviceId"][value="doors-windows"]').focus();
  await expect(page.locator(':focus')).toHaveAttribute('name', 'serviceId');
  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('1');
  await page.getByLabel('Las dimensiones todavía están por definir').check();
  await page
    .locator('#description')
    .fill('A sufficiently long conceptual request description.');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Temporal');
  await page.locator('#email').fill('temporal@example.invalid');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(page.locator('#demoAcknowledged')).toHaveAttribute(
    'aria-invalid',
    'true',
  );

  let promptCount = 0;
  let acceptLanguageChange = false;
  page.on('dialog', async (dialog) => {
    promptCount += 1;
    expect(dialog.message()).toContain('solicitud en curso');
    if (acceptLanguageChange) await dialog.accept();
    else await dialog.dismiss();
  });
  await page.getByLabel('Idioma').selectOption('/en/quote/');
  await expect(page).toHaveURL(/\/presupuesto\/$/);
  expect(promptCount).toBe(1);
  await page.getByRole('button', { name: 'Oscuro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => Object.keys(localStorage))).toContain(
    'jobie-theme-preference',
  );
  expect(
    await page.evaluate(() =>
      JSON.stringify({ ...localStorage, ...sessionStorage }),
    ),
  ).not.toContain('A sufficiently long');
  acceptLanguageChange = true;
  await page.getByLabel('Idioma').selectOption('/en/quote/');
  await expect(page).toHaveURL(/\/en\/quote\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[name="serviceId"]:checked')).toHaveCount(0);
  expect(promptCount).toBe(2);
  expect(
    await page.evaluate(() =>
      JSON.stringify({ ...localStorage, ...sessionStorage }),
    ),
  ).not.toContain('temporal@example.invalid');
  expect(externalRequests).toEqual([]);
});

test('explicit reset clears the draft and returns to a blank first step', async ({
  page,
}) => {
  await completeDoorRequest(page);
  await page
    .getByRole('button', {
      name: /Empezar de nuevo|Comezar de novo|Start over/,
    })
    .click();
  await expect(page.locator('[name="serviceId"]:checked')).toHaveCount(0);
  await expect(page.locator('[data-quote-wizard]')).toHaveAttribute(
    'data-dirty',
    'false',
  );
});

test('a deterministic simulated transport error is recoverable and retains only in-memory answers', async ({
  page,
}) => {
  await completeDoorRequest(page, '/presupuesto/?demoOutcome=error');
  await page.getByRole('button', { name: /Completar simulación/ }).click();
  await expect(page.getByRole('alert')).toContainText(
    'No se pudo completar la simulación. Tus respuestas siguen disponibles para reintentar.',
  );
  await expect(page.locator('#name')).toHaveCount(0);
  await page.getByRole('button', { name: /Anterior/ }).click();
  await expect(page.locator('#email')).toHaveValue('demo@example.invalid');
});

test('portfolio project links preserve query context in the five-step form', async ({
  page,
}) => {
  await page.goto('/trabajos/escalera-suspendida/');
  await page.locator('a[href*="projectId=suspended-staircase"]').click();
  await expect(page).toHaveURL(
    /serviceId=railings-stairs.*projectId=suspended-staircase/,
  );
  await expect(
    page.locator('[name="serviceId"][value="railings-stairs"]'),
  ).toBeChecked();
  await expect(
    page.getByText('Escalera suspendida', { exact: true }),
  ).toBeVisible();
});

test('captures key configurator states across reference sizes and themes', async ({
  page,
}) => {
  test.setTimeout(120_000);
  const output = 'docs/professional-v2/screenshots/phase-4-5';
  const viewports = [
    { name: 'desktop', width: 1920, height: 1080 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
  ];
  for (const viewport of viewports) {
    for (const theme of ['light', 'dark']) {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });
      await page.goto('/presupuesto/');
      if (viewport.width <= 900)
        await page.locator('[data-menu-toggle]').click();
      await page
        .getByRole('button', { name: theme === 'light' ? 'Claro' : 'Oscuro' })
        .click();
      if (viewport.width <= 900)
        await page.locator('[data-menu-toggle]').click();
      await page.screenshot({
        path: `${output}/service-${viewport.name}-${theme}.png`,
        fullPage: true,
      });
    }
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/presupuesto/');
  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: 'Oscuro' }).click();
  await page.screenshot({
    path: `${output}/materials-desktop-dark.png`,
    fullPage: true,
  });
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('2');
  await page.getByLabel('Las dimensiones todavía están por definir').check();
  await page
    .locator('#description')
    .fill('An example request for the visual configuration stage.');
  await page.getByRole('button', { name: 'Claro' }).click();
  await page.screenshot({
    path: `${output}/conditional-fields-desktop-light.png`,
    fullPage: true,
  });
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta es una demostración/).check();
  await page.getByRole('button', { name: 'Oscuro' }).click();
  await page.screenshot({
    path: `${output}/contact-desktop-dark.png`,
    fullPage: true,
  });
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: 'Claro' }).click();
  await page.screenshot({
    path: `${output}/review-desktop-light.png`,
    fullPage: true,
  });
  await page.getByRole('button', { name: /Completar simulación/ }).click();
  await expect(page.locator('.quote-wizard--result')).toBeVisible();
  await page.screenshot({
    path: `${output}/success-desktop-dark.png`,
    fullPage: true,
  });

  await completeDoorRequest(page, '/presupuesto/?demoOutcome=error');
  await page.getByRole('button', { name: /Completar simulación/ }).click();
  await expect(page.locator('.quote-alert--error')).toBeVisible();
  await page.getByRole('button', { name: 'Claro' }).click();
  await page.screenshot({
    path: `${output}/error-desktop-light.png`,
    fullPage: true,
  });
  await page.goto('/presupuesto/');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.getByRole('button', { name: 'Claro' }).click();
  await page.screenshot({
    path: `${output}/validation-errors-desktop-light.png`,
    fullPage: true,
  });
});

test('quote wizard reflows at all reference widths with text enlarged to 200 percent', async ({
  page,
}) => {
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/presupuesto/');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
  }
});
