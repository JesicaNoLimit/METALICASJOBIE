import { describe, expect, it } from 'vitest';
import {
  buildHreflangAlternates,
  canonicalHref,
  normalizedSiteUrl,
} from './seo';

describe('SEO URL helpers', () => {
  it('does not invent a public site URL', () => {
    expect(normalizedSiteUrl(undefined)).toBeUndefined();
    expect(canonicalHref(undefined, '/')).toBeUndefined();
    expect(buildHreflangAlternates(undefined, { es: '/', gl: '/gl/' })).toEqual(
      [],
    );
  });

  it('creates safe canonical and alternate URLs from configured origin', () => {
    expect(canonicalHref('https://example.test', '/gl/')).toBe(
      'https://example.test/gl/',
    );
    expect(
      buildHreflangAlternates('https://example.test', { es: '/', gl: '/gl/' }),
    ).toEqual([
      { locale: 'es', href: 'https://example.test/' },
      { locale: 'gl', href: 'https://example.test/gl/' },
    ]);
    expect(normalizedSiteUrl('javascript:alert(1)')).toBeUndefined();
  });
});
