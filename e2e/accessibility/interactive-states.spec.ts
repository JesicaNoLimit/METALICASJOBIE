import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

async function expectNoAxeViolations(
  page: import('@playwright/test').Page,
  state: string,
) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const violations = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    targets: violation.nodes.map((node) => node.target),
  }));
  expect(
    violations,
    `${state}: ${JSON.stringify(violations, null, 2)}`,
  ).toEqual([]);
}

test('mobile menu is fully keyboard operable and returns focus on Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const skipLink = page.locator('.skip-link');
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();

  const toggle = page.locator('[data-menu-toggle]');
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toBeFocused();
  await expectNoAxeViolations(page, 'mobile menu open');
  await page.keyboard.press('Tab');
  await expect(page.locator('.primary-nav a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('portfolio filters and the open project gallery remain accessible', async ({
  page,
}) => {
  await page.goto('/trabajos/');
  await page.locator('[data-filter="railings-stairs"]').click();
  await expect(page.locator('[data-project-count]')).toContainText('2');
  await expectNoAxeViolations(page, 'filtered portfolio');

  await page.goto('/trabajos/escalera-suspendida/');
  const opener = page.locator('[data-gallery-open]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-gallery-dialog]')).toBeVisible();
  await expectNoAxeViolations(page, 'open image dialog');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-gallery-dialog]')).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test('all five quote wizard states and simulated result pass axe scans', async ({
  page,
}) => {
  await page.goto('/presupuesto/');
  await expectNoAxeViolations(page, 'quote step 1');
  await page.locator('[name="serviceId"][value="doors-windows"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expectNoAxeViolations(page, 'quote step 2');

  await page.locator('[name="materialId"][value="steel"]').check();
  await page.locator('[name="finishId"][value="matte"]').check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expectNoAxeViolations(page, 'quote step 3');

  await page.locator('#elementType').selectOption('door');
  await page.locator('#quantity').fill('2');
  await page.getByLabel('Las dimensiones todavía están por definir').check();
  await page
    .locator('#description')
    .fill('Solicitud ficticia utilizada para revisar la interfaz.');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expect(page.locator('#name')).toHaveAttribute('autocomplete', 'name');
  await expect(page.locator('#email')).toHaveAttribute('autocomplete', 'email');
  await expect(page.locator('#phone')).toHaveAttribute('autocomplete', 'tel');
  await expectNoAxeViolations(page, 'quote step 4');

  await page.locator('#name').fill('Persona Ficticia');
  await page.locator('#email').fill('demo@example.invalid');
  await page.getByLabel(/Entiendo que esta solicitud no se enviará/).check();
  await page.getByRole('button', { name: /Continuar/ }).click();
  await expectNoAxeViolations(page, 'quote review step');

  await page.getByRole('button', { name: /Revisar solicitud/ }).click();
  await expect(page.locator('.quote-wizard--result')).toBeVisible();
  await expectNoAxeViolations(page, 'quote simulated success');
});

test('text spacing adjustments preserve quote content and controls at 320 CSS px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/presupuesto/');
  await page.addStyleTag({
    content:
      '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }',
  });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('[name="serviceId"]').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Continuar/ })).toBeVisible();
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport);
});

test('forced-colors mode retains visible native controls and keyboard focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  expect(
    await page.evaluate(() => matchMedia('(forced-colors: active)').matches),
  ).toBe(true);
  const skipLink = page.locator('.skip-link');
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Menú' })).toBeVisible();
});
