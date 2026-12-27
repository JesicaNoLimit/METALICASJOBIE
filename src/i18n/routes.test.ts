import { describe, expect, it } from 'vitest';
import {
  getPagePath,
  pageIds,
  pageRoutes,
  resolvePage,
  localeHome,
} from './routes';

describe('internationalized page routes', () => {
  it('defines an equivalent route for every page and locale', () => {
    for (const page of pageIds) {
      for (const locale of ['es', 'gl', 'en'] as const) {
        const path = getPagePath(locale, page);
        expect(resolvePage(path)).toEqual({ locale, page });
      }
    }
  });

  it('uses the approved locale-specific slugs', () => {
    expect(pageRoutes.about).toEqual({
      es: '/nosotros/',
      gl: '/gl/sobre/',
      en: '/en/about/',
    });
    expect(pageRoutes.portfolio).toEqual({
      es: '/trabajos/',
      gl: '/gl/traballos/',
      en: '/en/work/',
    });
  });

  it('normalizes missing trailing slashes and falls back to locale home', () => {
    expect(resolvePage('/en/services')).toEqual({
      locale: 'en',
      page: 'services',
    });
    expect(resolvePage('/unknown/')).toBeUndefined();
    expect(localeHome('gl')).toBe('/gl/');
  });
});
