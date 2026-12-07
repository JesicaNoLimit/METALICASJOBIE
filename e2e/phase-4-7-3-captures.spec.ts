import { expect, test } from '@playwright/test';

const captures = [
  {
    file: 'home-desktop-es-light.png',
    route: '/',
    width: 1920,
    theme: 'light',
  },
  {
    file: 'home-mobile-es-dark.png',
    route: '/',
    width: 390,
    theme: 'dark',
  },
  {
    file: 'about-desktop-es-dark.png',
    route: '/nosotros/',
    width: 1920,
    theme: 'dark',
  },
  {
    file: 'about-mobile-es-light.png',
    route: '/nosotros/',
    width: 390,
    theme: 'light',
  },
  {
    file: 'services-desktop-es-light.png',
    route: '/servicios/',
    width: 1920,
    theme: 'light',
  },
  {
    file: 'services-mobile-es-dark.png',
    route: '/servicios/',
    width: 390,
    theme: 'dark',
  },
  {
    file: 'portfolio-desktop-es-dark.png',
    route: '/trabajos/',
    width: 1920,
    theme: 'dark',
  },
  {
    file: 'portfolio-mobile-es-light.png',
    route: '/trabajos/',
    width: 390,
    theme: 'light',
  },
  {
    file: 'project-desktop-es-light.png',
    route: '/trabajos/escalera-suspendida/',
    width: 1920,
    theme: 'light',
  },
  {
    file: 'project-mobile-es-dark.png',
    route: '/trabajos/escalera-suspendida/',
    width: 390,
    theme: 'dark',
  },
  {
    file: 'quote-desktop-es-dark.png',
    route: '/presupuesto/',
    width: 1920,
    theme: 'dark',
  },
  {
    file: 'quote-mobile-es-light.png',
    route: '/presupuesto/',
    width: 390,
    theme: 'light',
  },
  {
    file: 'contact-desktop-es-light.png',
    route: '/contacto/',
    width: 1920,
    theme: 'light',
  },
  {
    file: 'contact-mobile-es-dark.png',
    route: '/contacto/',
    width: 390,
    theme: 'dark',
  },
] as const;

test('capture Phase 4.7.3 visual evidence', async ({ page }) => {
  test.setTimeout(180_000);
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  const externalRequests: string[] = [];
  const origin = new URL(String(test.info().project.use.baseURL)).origin;

  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('requestfailed', (request) => failedRequests.push(request.url()));
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin)
      externalRequests.push(request.url());
  });

  for (const capture of captures) {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(capture.route);
    await page.locator(`[data-theme-choice="${capture.theme}"]`).click();
    await page.setViewportSize({ width: capture.width, height: 1080 });
    await expect(page.locator('html')).toHaveAttribute(
      'data-theme',
      capture.theme,
    );
    await page.evaluate(async () => {
      const images = Array.from(document.images);
      images.forEach((image) => (image.loading = 'eager'));
      await Promise.all(images.map((image) => image.decode()));
    });

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );

    await page.screenshot({
      path: `docs/professional-v2/screenshots/phase-4-7-3/${capture.file}`,
      fullPage: true,
      animations: 'disabled',
    });
  }

  expect(pageErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(externalRequests).toEqual([]);
});
