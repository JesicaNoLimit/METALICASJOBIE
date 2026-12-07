import { expect, test } from '@playwright/test';

const projects = [
  {
    id: 'suspended-staircase',
    es: '/trabajos/escalera-suspendida/',
    gl: '/gl/traballos/escaleira-suspendida/',
    en: '/en/work/suspended-staircase/',
    category: 'railings-stairs',
    galleryImages: 2,
  },
  {
    id: 'industrial-loft',
    es: '/trabajos/loft-industrial/',
    gl: '/gl/traballos/loft-metalico/',
    en: '/en/work/industrial-loft/',
    category: 'doors-windows',
    galleryImages: 3,
  },
  {
    id: 'modular-pergola',
    es: '/trabajos/pergola-modular/',
    gl: '/gl/traballos/pergola-de-sombra/',
    en: '/en/work/modular-pergola/',
    category: 'metal-structures',
    galleryImages: 2,
  },
  {
    id: 'modular-structure',
    es: '/trabajos/estructura-modular/',
    gl: '/gl/traballos/estrutura-modular/',
    en: '/en/work/modular-structure/',
    category: 'metal-structures',
    galleryImages: 2,
  },
  {
    id: 'horizon-railing',
    es: '/trabajos/horizonte/',
    gl: '/gl/traballos/varanda-horizonte/',
    en: '/en/work/horizon-railing/',
    category: 'railings-stairs',
    galleryImages: 2,
  },
  {
    id: 'precision-part',
    es: '/trabajos/precision/',
    gl: '/gl/traballos/peza-metalica-personalizada/',
    en: '/en/work/custom-metal-part/',
    category: 'repair-fabrication',
    galleryImages: 2,
  },
] as const;
const listing = {
  es: '/trabajos/',
  gl: '/gl/traballos/',
  en: '/en/work/',
} as const;
const locales = ['es', 'gl', 'en'] as const;

test('all localized portfolio listings and 18 conceptual detail routes render without indexable metadata', async ({
  page,
}) => {
  for (const locale of locales) {
    await page.goto(listing[locale]);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('[data-project-card]')).toHaveCount(6);
    await expect(
      page.locator('[data-project-card] img').first(),
    ).toHaveAttribute('loading', 'eager');
    await expect(
      page.locator('[data-project-card] img').nth(1),
    ).toHaveAttribute('loading', 'lazy');
    await expect(
      page.locator('[data-project-card] .project-card__visual').first(),
    ).toHaveAttribute('href', projects[0][locale]);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    const listingImages = page.locator('[data-project-card] img');
    await listingImages.evaluateAll((elements) => {
      elements.forEach((element) => {
        (element as HTMLImageElement).loading = 'eager';
      });
    });
    await expect
      .poll(() =>
        page
          .locator('[data-project-card] img')
          .evaluateAll((images) =>
            images.every(
              (image) => (image as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      )
      .toBe(true);
    for (const project of projects) {
      await page.goto(project[locale]);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.project-detail__notice')).toBeVisible();
      const relatedSection = page.locator('.project-detail__recommendations');
      if (await relatedSection.count()) {
        await expect(relatedSection.locator('.eyebrow')).not.toHaveText(
          await relatedSection.locator('h2').innerText(),
        );
      }
      await expect(page.locator('.project-gallery__item')).toHaveCount(
        project.galleryImages,
      );
      const detailImages = page.locator('.project-detail img');
      await detailImages.evaluateAll((elements) => {
        elements.forEach((element) => {
          (element as HTMLImageElement).loading = 'eager';
        });
      });
      await expect
        .poll(() =>
          page
            .locator('.project-detail img')
            .evaluateAll((images) =>
              images.every(
                (image) => (image as HTMLImageElement).naturalWidth > 0,
              ),
            ),
        )
        .toBe(true);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        /.+/,
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow',
      );
      const options = await page
        .locator('[data-language-picker] option')
        .evaluateAll((items) =>
          items.map((item) => (item as HTMLOptionElement).value),
        );
      for (const translated of locales)
        expect(options).toContain(project[translated]);
    }
  }
});

test('category filters update results, status text, shareable URL, reset, and language equivalence', async ({
  page,
}) => {
  await page.goto('/trabajos/');
  await expect(page.locator('[data-project-card]')).toHaveCount(6);
  await page.locator('[data-filter="railings-stairs"]').click();
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(2);
  await expect(page).toHaveURL(/category=railings-stairs/);
  await expect(page.locator('[data-project-count]')).toContainText('2');
  await page.getByLabel('Idioma').selectOption('/gl/traballos/');
  await expect(page).toHaveURL(/\/gl\/traballos\/\?category=railings-stairs$/);
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(2);
  await page.locator('[data-filter="all"]').click();
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(6);
  await expect(page).toHaveURL('/gl/traballos/');
  await page.goto('/trabajos/?category=unknown');
  await expect(page).toHaveURL('/trabajos/');
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(6);
});

test('project context is validated in quote links, related service, and featured homepage', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.locator('.home-project-grid [data-project-card]'),
  ).toHaveCount(3);
  await page.goto('/trabajos/escalera-suspendida/');
  await expect(page.locator('.project-detail__related a')).toHaveAttribute(
    'href',
    '/servicios/barandillas-escaleras/',
  );
  await expect(page.locator('.portfolio-cta a')).toHaveAttribute(
    'href',
    '/presupuesto/?serviceId=railings-stairs&projectId=suspended-staircase',
  );
  await page.goto('/servicios/barandillas-escaleras/');
  await expect(
    page.locator('.service-projects [data-project-card]'),
  ).toHaveCount(2);
});

test('native gallery opens by keyboard, closes with Escape, and restores focus', async ({
  page,
}) => {
  await page.goto('/trabajos/escalera-suspendida/');
  const opener = page.locator('[data-gallery-open]').nth(1);
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('[data-gallery-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveAttribute(
    'src',
    /images\/optimized\/project-staircase-detail\/project-staircase-detail-1200\.webp/,
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test('portfolio and detail pages do not overflow or request external resources', async ({
  page,
}, testInfo) => {
  const origin = new URL(String(testInfo.project.use.baseURL)).origin;
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) external.push(request.url());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of ['/trabajos/', '/trabajos/escalera-suspendida/']) {
      await page.goto(route);
      const widths = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(widths.document).toBeLessThanOrEqual(widths.viewport);
    }
  }
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('catalogue remains readable without JavaScript and reflows at 200 percent text size', async ({
  browser,
}, testInfo) => {
  const baseURL = testInfo.project.use.baseURL as string;
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto('/trabajos/');
  await expect(page.locator('[data-project-card]')).toHaveCount(6);
  await expect(page.locator('[data-project-filters]')).toBeHidden();
  await expect(page.locator('[data-project-card] a').first()).toHaveAttribute(
    'href',
    '/trabajos/escalera-suspendida/',
  );
  await context.close();

  const textZoom = await browser.newPage({
    viewport: { width: 390, height: 844 },
    baseURL,
  });
  await textZoom.goto('/trabajos/');
  await textZoom.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  const dimensions = await textZoom.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await textZoom.close();
});

test('captures portfolio, filtered listing, detail and open gallery in both themes and reference viewports', async ({
  page,
}) => {
  test.setTimeout(300_000);
  const captures = [
    { name: 'portfolio', route: '/trabajos/' },
    { name: 'filtered', route: '/trabajos/?category=railings-stairs' },
    { name: 'detail', route: '/trabajos/escalera-suspendida/' },
    {
      name: 'gallery-open',
      route: '/trabajos/escalera-suspendida/',
      openGallery: true,
    },
  ];
  const viewports = [
    { name: 'desktop-1920x1080', width: 1920, height: 1080 },
    { name: 'tablet-768x1024', width: 768, height: 1024 },
    { name: 'mobile-390x844', width: 390, height: 844 },
  ];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const capture of captures) {
      for (const theme of ['light', 'dark'] as const) {
        await page.goto(capture.route);
        if (viewport.width <= 768)
          await page.locator('[data-menu-toggle]').click();
        await page.locator(`[data-theme-choice="${theme}"]`).click();
        if (viewport.width <= 768)
          await page.locator('[data-menu-toggle]').click();
        if (capture.openGallery)
          await page.locator('[data-gallery-open]').first().click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.screenshot({
          path: `docs/professional-v2/screenshots/phase-4-4/${capture.name}-${viewport.name}-${theme}.png`,
          fullPage: !capture.openGallery,
          animations: 'disabled',
        });
      }
    }
  }
});
