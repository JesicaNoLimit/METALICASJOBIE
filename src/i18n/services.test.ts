import { describe, expect, it } from 'vitest';
import {
  buildServicePathMap,
  getServicePath,
  isValidServiceId,
  resolveServiceQuoteContext,
  serviceQuotePath,
} from './services';

const entries = [
  {
    data: {
      serviceId: 'doors-windows',
      locale: 'es' as const,
      slug: 'puertas-ventanas',
      published: true,
    },
  },
  {
    data: {
      serviceId: 'doors-windows',
      locale: 'gl' as const,
      slug: 'portas-fiestras',
      published: true,
    },
  },
  {
    data: {
      serviceId: 'doors-windows',
      locale: 'en' as const,
      slug: 'doors-windows',
      published: true,
    },
  },
  {
    data: {
      serviceId: 'draft-only',
      locale: 'es' as const,
      slug: 'draft',
      published: false,
    },
  },
] as never;

describe('localized service routes', () => {
  it('builds equivalent localized paths from stable service IDs', () => {
    const paths = buildServicePathMap(entries);
    expect(getServicePath(paths, 'es', 'doors-windows')).toBe(
      '/servicios/puertas-ventanas/',
    );
    expect(getServicePath(paths, 'gl', 'doors-windows')).toBe(
      '/gl/servizos/portas-fiestras/',
    );
    expect(getServicePath(paths, 'en', 'doors-windows')).toBe(
      '/en/services/doors-windows/',
    );
    expect(getServicePath(paths, 'gl', 'draft-only')).toBeUndefined();
  });

  it('accepts only known stable IDs and validates quote query context', () => {
    const ids = ['doors-windows', 'railings-stairs'];
    expect(isValidServiceId('doors-windows', ids)).toBe(true);
    expect(isValidServiceId('https://example.invalid', ids)).toBe(false);
    expect(serviceQuotePath('es', 'doors-windows', ids)).toBe(
      '/presupuesto/?serviceId=doors-windows',
    );
    expect(serviceQuotePath('en', 'other', ids)).toBe('/en/quote/');
    expect(
      resolveServiceQuoteContext(
        new URLSearchParams('service=doors-windows'),
        ids,
      ),
    ).toBe('doors-windows');
    expect(
      resolveServiceQuoteContext(new URLSearchParams('service=unknown'), ids),
    ).toBeUndefined();
    expect(
      resolveServiceQuoteContext(
        new URLSearchParams('service=https%3A%2F%2Fexample.invalid'),
        ids,
      ),
    ).toBeUndefined();
  });
});
