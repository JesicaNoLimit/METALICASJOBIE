import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
const routes = [
  '/',
  '/nosotros/',
  '/servicios/',
  '/servicios/puertas-ventanas/',
  '/servicios/barandillas-escaleras/',
  '/servicios/estructuras-metalicas/',
  '/servicios/reparacion-fabricacion/',
  '/trabajos/',
  '/trabajos/escalera-suspendida/',
  '/trabajos/loft-industrial/',
  '/trabajos/pergola-modular/',
  '/trabajos/estructura-modular/',
  '/trabajos/horizonte/',
  '/trabajos/precision/',
  '/presupuesto/',
  '/contacto/',
  '/legal/',
  '/gl/',
  '/gl/sobre/',
  '/gl/servizos/',
  '/gl/servizos/portas-fiestras/',
  '/gl/servizos/varandas-escaleiras/',
  '/gl/servizos/estruturas-metalicas/',
  '/gl/servizos/reparacions-fabricacion/',
  '/gl/traballos/',
  '/gl/traballos/escaleira-suspendida/',
  '/gl/traballos/loft-metalico/',
  '/gl/traballos/pergola-de-sombra/',
  '/gl/traballos/estrutura-modular/',
  '/gl/traballos/varanda-horizonte/',
  '/gl/traballos/peza-metalica-personalizada/',
  '/gl/orzamento/',
  '/gl/contacto/',
  '/gl/legal/',
  '/en/',
  '/en/about/',
  '/en/services/',
  '/en/services/doors-windows/',
  '/en/services/railings-stairs/',
  '/en/services/metal-structures/',
  '/en/services/repair-fabrication/',
  '/en/work/',
  '/en/work/suspended-staircase/',
  '/en/work/industrial-loft/',
  '/en/work/modular-pergola/',
  '/en/work/modular-structure/',
  '/en/work/horizon-railing/',
  '/en/work/custom-metal-part/',
  '/en/quote/',
  '/en/contact/',
  '/en/legal/',
  '/404.html',
];
const themes = [
  { preference: 'light', colorScheme: 'light', expected: 'light' },
  { preference: 'dark', colorScheme: 'dark', expected: 'dark' },
  { preference: 'system', colorScheme: 'light', expected: 'system' },
  { preference: 'system', colorScheme: 'dark', expected: 'system' },
] as const;

for (const route of routes) {
  for (const theme of themes) {
    test(`axe WCAG scan: ${route} · ${theme.preference}/${theme.colorScheme}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: theme.colorScheme });
      await page.addInitScript((preference) => {
        localStorage.setItem('jobie-theme-preference', preference);
      }, theme.preference);
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute(
        'data-theme',
        theme.preference === 'system' ? theme.colorScheme : theme.expected,
      );
      await expect(page.locator('html')).toHaveAttribute(
        'data-theme-preference',
        theme.preference,
      );

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const violations = results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      }));
      expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
    });
  }
}

test('built static page matrix covers all generated HTML pages', () => {
  expect(routes).toHaveLength(52);
  expect(new Set(routes).size).toBe(52);
  expect(routes).toContain('/404.html');
});
