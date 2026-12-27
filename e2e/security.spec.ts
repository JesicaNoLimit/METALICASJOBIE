import { expect, test } from '@playwright/test';

test('quote text is escaped, remains transient, and causes no external requests', async ({
  page,
}) => {
  await page.addInitScript(() => {
    (window as Window & { __injectedCodeRan?: boolean }).__injectedCodeRan =
      false;
  });
  await page.goto('/presupuesto/');

  const origin = new URL(page.url()).origin;
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) {
      externalRequests.push(request.url());
    }
  });

  const description =
    'Diseño ñandú & estructura <img src=x onerror="window.__injectedCodeRan=true"> <script>window.__injectedCodeRan=true</script>';

  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('1');
  await page.locator('#description').fill(description);
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Persona ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta solicitud no se enviará/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();

  const review = page.locator('.quote-review');
  await expect(review.getByText(description, { exact: true })).toBeVisible();
  await expect(review.locator('img, svg, script')).toHaveCount(0);
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __injectedCodeRan?: boolean }).__injectedCodeRan,
    ),
  ).toBe(false);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: Object.values(localStorage),
      session: Object.values(sessionStorage),
    }),
  );
  expect(storage).not.toContain('demo@example.invalid');
  expect(storage).not.toContain(description);
  expect(externalRequests).toEqual([]);
});

test('services hero uses a distinct local illustration from the about page', async ({
  page,
}) => {
  await page.goto('/nosotros/');
  const aboutImage = await page
    .locator('.about-illustration img')
    .getAttribute('src');
  await page.goto('/servicios/');
  const servicesImage = page.locator('.services-index-visual img');
  await expect(servicesImage).toBeVisible();
  await expect(servicesImage).toHaveAttribute(
    'alt',
    'Trabajo de soldadura sobre una pieza metálica, con equipo de protección.',
  );
  expect(await servicesImage.getAttribute('src')).not.toBe(aboutImage);
  expect(await servicesImage.getAttribute('src')).toContain(
    '/images/optimized/service-repair-fabrication/',
  );
});
