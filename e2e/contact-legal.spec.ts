import { expect, test } from '@playwright/test';

const locales = [
  { locale: 'es', contact: '/contacto/', legal: '/legal/', title: 'Contacto' },
  {
    locale: 'gl',
    contact: '/gl/contacto/',
    legal: '/gl/legal/',
    title: 'Contacto',
  },
  {
    locale: 'en',
    contact: '/en/contact/',
    legal: '/en/legal/',
    title: 'Contact',
  },
];

test('contact and legal pages render translated, transparent information in every locale', async ({
  page,
}) => {
  for (const item of locales) {
    await page.goto(item.contact);
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /.+/,
    );
    await expect(page.locator('.contact-step-list li')).toHaveCount(5);
    await expect(page.locator('.faq-list details')).toHaveCount(6);
    await expect(page.locator('.contact-explore nav a')).toHaveCount(5);
    await expect(
      page.locator('.contact-configurator a.button'),
    ).toHaveAttribute(
      'href',
      item.locale === 'es'
        ? '/presupuesto/'
        : item.locale === 'gl'
          ? '/gl/orzamento/'
          : '/en/quote/',
    );

    await page.goto(item.legal);
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.legal-toc a')).toHaveCount(4);
    await expect(page.locator('.legal-sections > section')).toHaveCount(4);
    await expect(page.locator('.legal-note')).toBeVisible();
    await expect(page.locator('.legal-blocks > section')).toHaveCount(21);
    await expect(page.locator('.legal-note')).toContainText(
      item.locale === 'es'
        ? 'carácter ilustrativo'
        : item.locale === 'gl'
          ? 'carácter ilustrativo'
          : 'illustrative',
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  }
});

test('native FAQs work by keyboard and internal links resolve without fake contact channels', async ({
  page,
}, testInfo) => {
  const localOrigin = new URL(testInfo.project.use.baseURL as string).origin;
  const externalRequests: string[] = [];
  const errors: string[] = [];
  const consoleErrors: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== localOrigin)
      externalRequests.push(request.url());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  await page.goto('/contacto/');
  const firstQuestion = page.locator('.faq-list summary').first();
  await firstQuestion.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.faq-list details').first()).toHaveAttribute(
    'open',
    '',
  );
  await expect(
    page.locator('.faq-list details').first().locator('p'),
  ).toBeVisible();
  await expect(page.locator('a[href^="tel:"], a[href^="mailto:"]')).toHaveCount(
    0,
  );
  await expect(
    page.locator(
      'a[href*="whatsapp"], a[href*="formspree"], a[href*="maps.google"]',
    ),
  ).toHaveCount(0);

  const internalLinks = await page
    .locator('a[href^="/"]')
    .evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
  for (const link of internalLinks) {
    const response = await page.request.get(link);
    expect(response.status(), link).toBeLessThan(400);
  }
  expect(externalRequests).toEqual([]);
  expect(errors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('current application stores only the visual preference and makes no third-party requests', async ({
  page,
}, testInfo) => {
  const localOrigin = new URL(testInfo.project.use.baseURL as string).origin;
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== localOrigin)
      externalRequests.push(request.url());
  });
  await page.goto('/presupuesto/');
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
    .fill('Fictional, temporary project description.');
  await page.getByRole('button', { name: /Continuar/ }).click();
  await page.locator('#name').fill('Fictional Person');
  await page.locator('#email').fill('person@example.invalid');
  await page.getByLabel(/Entiendo que esta solicitud no se enviará/).check();
  await page.locator('[data-theme-choice="dark"]').click();

  const storage = await page.evaluate(async () => ({
    local: Object.keys(localStorage),
    localValues: Object.values(localStorage),
    session: Object.keys(sessionStorage),
    cookie: document.cookie,
    databases: indexedDB.databases ? await indexedDB.databases() : [],
  }));
  expect(storage.local).toEqual(['jobie-theme-preference']);
  expect(storage.localValues).toEqual(['dark']);
  expect(storage.session).toEqual([]);
  expect(storage.cookie).toBe('');
  expect(storage.databases).toEqual([]);
  expect(externalRequests).toEqual([]);
  await expect(page).toHaveURL(/\/presupuesto\/$/);
});

test('captures contact and legal pages in representative viewports and themes', async ({
  page,
}) => {
  const directory = 'docs/professional-v2/screenshots/phase-4-6';
  const captures = [
    {
      route: '/contacto/',
      name: 'contact-desktop-light',
      width: 1920,
      height: 1080,
      theme: 'light',
      openFaq: true,
    },
    {
      route: '/gl/contacto/',
      name: 'contact-mobile-dark',
      width: 390,
      height: 844,
      theme: 'dark',
      openFaq: false,
    },
    {
      route: '/legal/',
      name: 'privacy-tablet-light',
      width: 768,
      height: 1024,
      theme: 'light',
      openFaq: false,
    },
    {
      route: '/en/legal/',
      name: 'legal-desktop-dark',
      width: 1920,
      height: 1080,
      theme: 'dark',
      openFaq: false,
    },
  ];
  for (const capture of captures) {
    await page.setViewportSize({
      width: capture.width,
      height: capture.height,
    });
    await page.addInitScript((theme) => {
      localStorage.setItem('jobie-theme-preference', theme);
    }, capture.theme);
    await page.goto(capture.route);
    if (capture.openFaq)
      await page.locator('.faq-list summary').first().click();
    await page.screenshot({
      path: `${directory}/${capture.name}.png`,
      fullPage: true,
      animations: 'disabled',
    });
    await page.evaluate(() => localStorage.clear());
  }
});

test('contact and legal pages reflow at reference sizes with text scaled to 200 percent', async ({
  page,
}) => {
  for (const route of ['/contacto/', '/legal/']) {
    for (const width of [390, 768, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      const dimensions = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
        overflowing: Array.from(
          document.querySelectorAll<HTMLElement>('body *'),
        )
          .filter(
            (element) =>
              element.getBoundingClientRect().right >
              document.documentElement.clientWidth + 1,
          )
          .slice(0, 5)
          .map((element) => ({
            tag: element.tagName,
            className: element.className,
            text: element.textContent?.trim().slice(0, 50),
            right: Math.round(element.getBoundingClientRect().right),
          })),
        scrollables: Array.from(
          document.querySelectorAll<HTMLElement>('body *'),
        )
          .filter((element) => element.scrollWidth > element.clientWidth + 1)
          .slice(0, 8)
          .map((element) => ({
            tag: element.tagName,
            className: element.className,
            scroll: element.scrollWidth,
            client: element.clientWidth,
            left: Math.round(element.getBoundingClientRect().left),
            right: Math.round(element.getBoundingClientRect().right),
          })),
      }));
      expect(
        dimensions.document,
        `${route} at ${width}px: ${JSON.stringify({ overflowing: dimensions.overflowing, scrollables: dimensions.scrollables })}`,
      ).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});
