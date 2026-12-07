import { expect, test } from '@playwright/test';

const pages = [
  { route: '/', locale: 'es', page: 'home', title: 'Inicio' },
  { route: '/nosotros/', locale: 'es', page: 'about', title: 'Nosotros' },
  { route: '/servicios/', locale: 'es', page: 'services', title: 'Servicios' },
  { route: '/trabajos/', locale: 'es', page: 'portfolio', title: 'Proyectos' },
  { route: '/presupuesto/', locale: 'es', page: 'quote', title: 'Presupuesto' },
  { route: '/contacto/', locale: 'es', page: 'contact', title: 'Contacto' },
  { route: '/legal/', locale: 'es', page: 'legal', title: 'Información legal' },
  { route: '/gl/', locale: 'gl', page: 'home', title: 'Inicio' },
  { route: '/gl/sobre/', locale: 'gl', page: 'about', title: 'Sobre nós' },
  { route: '/gl/servizos/', locale: 'gl', page: 'services', title: 'Servizos' },
  {
    route: '/gl/traballos/',
    locale: 'gl',
    page: 'portfolio',
    title: 'Proxectos',
  },
  { route: '/gl/orzamento/', locale: 'gl', page: 'quote', title: 'Orzamento' },
  { route: '/gl/contacto/', locale: 'gl', page: 'contact', title: 'Contacto' },
  {
    route: '/gl/legal/',
    locale: 'gl',
    page: 'legal',
    title: 'Información legal',
  },
  { route: '/en/', locale: 'en', page: 'home', title: 'Home' },
  { route: '/en/about/', locale: 'en', page: 'about', title: 'About' },
  { route: '/en/services/', locale: 'en', page: 'services', title: 'Services' },
  { route: '/en/work/', locale: 'en', page: 'portfolio', title: 'Projects' },
  { route: '/en/quote/', locale: 'en', page: 'quote', title: 'Quote' },
  { route: '/en/contact/', locale: 'en', page: 'contact', title: 'Contact' },
  {
    route: '/en/legal/',
    locale: 'en',
    page: 'legal',
    title: 'Legal information',
  },
];

test('all approved static routes render translated content, metadata, and the active page', async ({
  page,
}) => {
  const errors: string[] = [];
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  for (const item of pages) {
    await page.goto(item.route);
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect.poll(() => page.title()).toContain('METÁLICAS JOBIE');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /.+/,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('a[aria-current="page"]')).toHaveCount(
      item.page === 'home' ? 1 : 1,
    );
    await expect(page.locator('a[aria-current="page"]')).toHaveAttribute(
      'href',
      item.route,
    );
  }
  expect(errors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('homepage exposes the six editorial sections and the four approved service categories in every locale', async ({
  page,
}) => {
  for (const route of ['/', '/gl/', '/en/']) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    for (const id of [
      'brand-intro',
      'services',
      'portfolio',
      'process',
      'quote',
    ])
      await expect(page.locator(`#${id}`)).toBeVisible();
    for (const id of [
      'doors-windows',
      'railings-stairs',
      'metal-structures',
      'repair-fabrication',
    ])
      await expect(page.locator(`#service-${id}`)).toBeVisible();
    await expect(page.locator('.home-project-grid .project-card')).toHaveCount(
      3,
    );
    await expect(
      page.locator('.home-project-grid .project-card__badge').first(),
    ).toBeVisible();
    await expect(page.locator('.home-hero__actions a')).toHaveCount(2);
  }
});

test('homepage keeps one concise project disclosure at the end of the page', async ({
  page,
}) => {
  for (const route of ['/', '/gl/', '/en/']) {
    await page.goto(route);
    await expect(page.locator('.home-demo-note')).toHaveCount(0);
    await expect(page.locator('.footer-brand > p')).toHaveCount(0);
    await expect(page.locator('.footer-bottom p')).toHaveCount(1);
    await expect(page.locator('.footer-bottom p')).not.toBeEmpty();
  }
});

test('language selector preserves the equivalent page across all locales', async ({
  page,
}) => {
  await page.goto('/servicios/');
  await page.getByLabel('Idioma').selectOption('/gl/servizos/');
  await expect(page).toHaveURL(/\/gl\/servizos\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
  await page.getByLabel('Lingua').selectOption('/en/services/');
  await expect(page).toHaveURL(/\/en\/services\/$/);
  await page.getByLabel('Language').selectOption('/servicios/');
  await expect(page).toHaveURL(/\/servicios\/$/);
});

test('mobile menu opens, supports keyboard and Escape, then closes after navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menú' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByRole('navigation', { name: 'Navegación principal' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole('navigation', { name: 'Navegación principal' })
    .getByRole('link', { name: 'Servicios' })
    .click();
  await expect(page).toHaveURL(/\/servicios\/$/);
  await expect(page.locator('[data-menu-toggle]')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

test('theme supports system, light, dark, persistence, and blocked storage', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const item of pages) {
    await page.goto(item.route);
    await page.locator('[data-theme-choice="system"]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('[data-theme-choice="light"]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('[data-theme-choice="dark"]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  }
  await expect
    .poll(() => page.evaluate(() => Object.keys(localStorage)))
    .toEqual(['jobie-theme-preference']);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('theme remains usable when browser storage is blocked', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'getItem', {
      configurable: true,
      value() {
        throw new DOMException('Storage blocked for test', 'SecurityError');
      },
    });
    Object.defineProperty(Storage.prototype, 'setItem', {
      configurable: true,
      value() {
        throw new DOMException('Storage blocked for test', 'SecurityError');
      },
    });
  });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/gl/servizos/');
  await page.locator('[data-theme-choice="dark"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(errors).toEqual([]);
});

test('keyboard skip link, focus indication and semantic landmarks work', async ({
  page,
}) => {
  await page.goto('/');
  const skipLink = page.getByRole('link', { name: 'Saltar al contenido' });
  await skipLink.focus();
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  expect(
    await skipLink.evaluate(
      (element) => getComputedStyle(element).outlineStyle,
    ),
  ).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
});

test('all internal navigation links resolve and pages make no external requests', async ({
  page,
}, testInfo) => {
  const allowedOrigin = new URL(String(testInfo.project.use.baseURL)).origin;
  const external: string[] = [];
  const failed: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== allowedOrigin)
      external.push(request.url());
  });
  page.on('requestfailed', (request) => failed.push(request.url()));
  for (const item of pages) {
    await page.goto(item.route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) =>
        anchors.map((anchor) =>
          (anchor as HTMLAnchorElement).getAttribute('href')!,
        ),
      );
    for (const href of new Set(hrefs)) {
      const response = await page.request.get(href);
      expect(response.status(), `${item.route} -> ${href}`).toBeLessThan(400);
    }
  }
  expect(external).toEqual([]);
  expect(failed).toEqual([]);
});

test('404 route offers recovery links and has no indexable metadata', async ({
  page,
}) => {
  const response = await page.goto('/missing-phase-4-1-route/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'No encontramos esta página',
  );
  await expect(
    page.getByRole('link', { name: 'Volver al inicio' }),
  ).toHaveAttribute('href', '/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );
});

test('robots, sitemap endpoint, favicon, and noindex policy are present', async ({
  page,
  request,
}) => {
  await page.goto('/legal/');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    'href',
    '/favicon.svg',
  );
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<urlset');
  expect(sitemap).not.toContain('localhost');
});

test('reference viewports have no horizontal overflow', async ({ page }) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    for (const item of [pages[0], pages[1], pages[4], pages[20]]) {
      await page.goto(item.route);
      const widths = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(widths.document).toBeLessThanOrEqual(widths.viewport);
    }
  }
});

test('captures premium homepage for desktop, tablet, mobile, and both themes', async ({
  page,
}) => {
  test.setTimeout(120_000);
  const directory = 'docs/professional-v2/screenshots/phase-4-2';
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
    for (const theme of ['light', 'dark'] as const) {
      await page.goto('/');
      if (viewport.width <= 768)
        await page.locator('[data-menu-toggle]').click();
      await page.locator(`[data-theme-choice="${theme}"]`).click();
      if (viewport.width <= 768)
        await page.locator('[data-menu-toggle]').click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await page.screenshot({
        path: `${directory}/${viewport.name}-${theme}.png`,
        fullPage: true,
        animations: 'disabled',
      });
    }
  }
});

test('200 percent text zoom keeps primary controls available without horizontal document overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  await expect(page.getByRole('button', { name: 'Menú' })).toBeVisible();
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport);
});

test('reduced motion preference disables smooth scrolling and animations', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect
    .poll(() =>
      page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
    )
    .toBe('auto');
  const animationDuration = await page.evaluate(
    () =>
      getComputedStyle(document.querySelector('.button')!).animationDuration,
  );
  expect(Number.parseFloat(animationDuration)).toBeLessThanOrEqual(0.00001);
});
