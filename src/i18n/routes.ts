import type { Locale } from './dictionaries';

export const pageIds = [
  'home',
  'about',
  'services',
  'portfolio',
  'quote',
  'contact',
  'legal',
] as const;
export type PageId = (typeof pageIds)[number];

// Pages are excluded from indexing until copy, translations, and legal content are approved.
export const indexablePages: ReadonlySet<PageId> = new Set();

export const pageRoutes: Record<PageId, Record<Locale, string>> = {
  home: { es: '/', gl: '/gl/', en: '/en/' },
  about: { es: '/nosotros/', gl: '/gl/sobre/', en: '/en/about/' },
  services: { es: '/servicios/', gl: '/gl/servizos/', en: '/en/services/' },
  portfolio: { es: '/trabajos/', gl: '/gl/traballos/', en: '/en/work/' },
  quote: { es: '/presupuesto/', gl: '/gl/orzamento/', en: '/en/quote/' },
  contact: { es: '/contacto/', gl: '/gl/contacto/', en: '/en/contact/' },
  legal: { es: '/legal/', gl: '/gl/legal/', en: '/en/legal/' },
};

export function getPagePath(locale: Locale, page: PageId): string {
  return pageRoutes[page][locale];
}

export function resolvePage(
  pathname: string,
): { locale: Locale; page: PageId } | undefined {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const page of pageIds) {
    for (const locale of ['es', 'gl', 'en'] as const) {
      if (pageRoutes[page][locale] === normalized) return { locale, page };
    }
  }
  return undefined;
}

export function localeHome(locale: Locale): string {
  return pageRoutes.home[locale];
}
