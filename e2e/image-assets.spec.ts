import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/nosotros/',
  '/servicios/',
  '/trabajos/',
  '/trabajos/escalera-suspendida/',
  '/gl/servizos/',
  '/en/work/',
];

test('integrated local image assets load with dimensions, alt text, and responsive sources', async ({
  page,
}) => {
  const failedRequests: string[] = [];
  page.on('requestfailed', (request) => {
    if (new URL(request.url()).origin === new URL(page.url()).origin) {
      failedRequests.push(request.url());
    }
  });

  for (const route of routes) {
    await page.goto(route);
    const images = page.locator('img');
    await images.evaluateAll((elements) => {
      elements.forEach((element) => {
        (element as HTMLImageElement).loading = 'eager';
      });
    });
    await expect
      .poll(() =>
        images.evaluateAll((elements) =>
          elements.every((element) => {
            const image = element as HTMLImageElement;
            return image.complete && image.naturalWidth > 0;
          }),
        ),
      )
      .toBe(true);
    const brokenImages = await page.locator('img').evaluateAll((images) =>
      images
        .filter((image) => {
          const element = image as HTMLImageElement;
          return (
            !element.complete ||
            element.naturalWidth === 0 ||
            element.width === 0 ||
            element.height === 0 ||
            element.alt === undefined
          );
        })
        .map((image) => (image as HTMLImageElement).currentSrc),
    );
    expect(brokenImages, route).toEqual([]);

    const responsivePictures = page.locator(
      'picture:has(source[type="image/avif"])',
    );
    if ((await responsivePictures.count()) > 0) {
      await expect(
        responsivePictures.first().locator('source[type="image/webp"]'),
      ).toHaveAttribute('srcset', /\.webp\s+\d+w/);
    }
  }

  expect(failedRequests).toEqual([]);
});
