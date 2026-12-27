import { expect, test } from '@playwright/test';

const services = [
  {
    id: 'doors-windows',
    title: {
      es: 'Puertas y ventanas',
      gl: 'Portas e xanelas',
      en: 'Doors and windows',
    },
    paths: {
      es: '/servicios/puertas-ventanas/',
      gl: '/gl/servizos/portas-fiestras/',
      en: '/en/services/doors-windows/',
    },
  },
  {
    id: 'railings-stairs',
    title: {
      es: 'Barandillas y escaleras',
      gl: 'Varandas e escaleiras',
      en: 'Railings and staircases',
    },
    paths: {
      es: '/servicios/barandillas-escaleras/',
      gl: '/gl/servizos/varandas-escaleiras/',
      en: '/en/services/railings-stairs/',
    },
  },
  {
    id: 'metal-structures',
    title: {
      es: 'Estructuras metálicas',
      gl: 'Estruturas metálicas',
      en: 'Metal structures',
    },
    paths: {
      es: '/servicios/estructuras-metalicas/',
      gl: '/gl/servizos/estruturas-metalicas/',
      en: '/en/services/metal-structures/',
    },
  },
  {
    id: 'repair-fabrication',
    title: {
      es: 'Reparaciones y fabricación',
      gl: 'Reparacións e fabricación',
      en: 'Repair and fabrication',
    },
    paths: {
      es: '/servicios/reparacion-fabricacion/',
      gl: '/gl/servizos/reparacions-fabricacion/',
      en: '/en/services/repair-fabrication/',
    },
  },
] as const;

const locales = ['es', 'gl', 'en'] as const;
const servicesHeroAlt = {
  es: 'Trabajo de soldadura sobre una pieza metálica, con equipo de protección.',
  gl: 'Traballo de soldadura nunha peza metálica, con equipo de protección.',
  en: 'A metal component being welded with protective equipment.',
} as const;

test('about and services index pages render editorial content and localized links', async ({
  page,
}) => {
  const routes = [
    { locale: 'es', about: '/nosotros/', services: '/servicios/' },
    { locale: 'gl', about: '/gl/sobre/', services: '/gl/servizos/' },
    { locale: 'en', about: '/en/about/', services: '/en/services/' },
  ] as const;

  for (const route of routes) {
    await page.goto(route.about);
    await expect(page.locator('html')).toHaveAttribute('lang', route.locale);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.philosophy-grid h2')).toHaveCount(1);
    await expect(page.locator('.values-section h2')).toHaveCount(1);
    await expect(page.locator('.materials-section h2')).toHaveCount(1);
    await expect(page.locator('.process-section h2')).toHaveCount(1);
    await expect(page.locator('.about-cta h2')).toHaveCount(1);
    await expect(page.locator('.value-editorial-list li')).toHaveCount(6);
    await expect(page.locator('.material-list li')).toHaveCount(4);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );

    await page.goto(route.services);
    await expect(page.locator('html')).toHaveAttribute('lang', route.locale);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const heroImage = page.locator('.services-index-visual img');
    await expect(heroImage).toHaveAttribute(
      'src',
      /service-repair-fabrication\/service-repair-fabrication-1200\.webp$/,
    );
    await expect(heroImage).toHaveAttribute(
      'alt',
      servicesHeroAlt[route.locale],
    );
    await expect(heroImage).toHaveJSProperty('complete', true);
    expect(
      await heroImage.evaluate((image: HTMLImageElement) => image.naturalWidth),
    ).toBeGreaterThan(0);
    await expect(page.locator('.service-editorial')).toHaveCount(4);
    for (const service of services)
      await expect(
        page.locator(`a[href="${service.paths[route.locale]}"]`).first(),
      ).toBeVisible();
  }
});

test('all twelve service details expose translated fields, metadata, breadcrumbs, quote context, and equivalent language routes', async ({
  page,
}) => {
  for (const service of services) {
    for (const locale of locales) {
      const route = service.paths[locale];
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        service.title[locale],
      );
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        /.+/,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        await page.title(),
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow',
      );
      await expect(
        page.getByRole('navigation', {
          name:
            locale === 'es'
              ? 'Ruta de navegación'
              : locale === 'gl'
                ? 'Ruta de navegación'
                : 'Breadcrumb',
        }),
      ).toBeVisible();
      await expect(page.locator('.service-attribute')).toHaveCount(3);
      await expect(page.locator('.service-detail-hero img')).toHaveAttribute(
        'loading',
        'eager',
      );
      await expect(page.locator('.service-detail-hero img')).toHaveAttribute(
        'fetchpriority',
        'high',
      );
      await expect(page.locator('.service-related__links a')).toHaveCount(3);
      await expect(
        page.locator('a[href*="?serviceId="]').first(),
      ).toHaveAttribute('href', new RegExp(`serviceId=${service.id}`));

      const languageSelect = page.locator('[data-language-picker]');
      for (const target of locales)
        await expect(
          languageSelect.locator(`option[value="${service.paths[target]}"]`),
        ).toHaveCount(1);
      const nextLocale =
        locales[(locales.indexOf(locale) + 1) % locales.length];
      await languageSelect.selectOption(service.paths[nextLocale]);
      await expect(page).toHaveURL(
        new RegExp(
          `${service.paths[nextLocale].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
        ),
      );
      await expect(page.locator('html')).toHaveAttribute('lang', nextLocale);
    }
  }
});

test('service detail and about pages have no broken local links, external requests, or console errors', async ({
  page,
}, testInfo) => {
  const allowedOrigin = new URL(String(testInfo.project.use.baseURL)).origin;
  const external: string[] = [];
  const failed: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== allowedOrigin)
      external.push(request.url());
  });
  page.on('requestfailed', (request) => failed.push(request.url()));
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  const routes = [
    '/nosotros/',
    '/servicios/',
    ...services.map((service) => service.paths.es),
  ];
  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) =>
        anchors.map((anchor) =>
          (anchor as HTMLAnchorElement).getAttribute('href')!,
        ),
      );
    for (const href of new Set(hrefs)) {
      const response = await page.request.get(href);
      expect(response.status(), `${route} -> ${href}`).toBeLessThan(400);
    }
  }
  expect(external).toEqual([]);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test('about, services index, and one service detail reflow at reference sizes and 200 percent text scaling', async ({
  page,
}) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of ['/nosotros/', '/servicios/', services[0].paths.es]) {
      await page.goto(route);
      const widths = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(widths.document).toBeLessThanOrEqual(widths.viewport);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/nosotros/');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
    offenders: Array.from(document.querySelectorAll('body *'))
      .filter((element) => element.scrollWidth > element.clientWidth + 1)
      .map((element) => ({
        tag: element.tagName,
        className:
          typeof element.className === 'string' ? element.className : '',
        text: element.textContent?.trim().slice(0, 60),
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }))
      .slice(0, 12),
  }));
  expect(widths.document, JSON.stringify(widths.offenders)).toBeLessThanOrEqual(
    widths.viewport,
  );
});

test('captures about, services, and one service detail at all approved viewports and themes', async ({
  page,
}) => {
  test.setTimeout(300_000);
  const captures = [
    { route: '/nosotros/', name: 'about' },
    { route: '/servicios/', name: 'services' },
    { route: services[0].paths.es, name: 'service-doors-windows' },
  ];
  const viewports = [
    { name: 'desktop-1920x1080', width: 1920, height: 1080 },
    { name: 'tablet-768x1024', width: 768, height: 1024 },
    { name: 'mobile-390x844', width: 390, height: 844 },
  ];
  for (const viewport of viewports) {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    for (const capture of captures) {
      for (const theme of ['light', 'dark'] as const) {
        await page.goto(capture.route);
        if (viewport.width <= 768)
          await page.locator('[data-menu-toggle]').click();
        await page.locator(`[data-theme-choice="${theme}"]`).click();
        if (viewport.width <= 768)
          await page.locator('[data-menu-toggle]').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.screenshot({
          path: `docs/professional-v2/screenshots/phase-4-3/${capture.name}-${viewport.name}-${theme}.png`,
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  }
});
