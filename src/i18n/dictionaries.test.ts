import { describe, expect, it } from 'vitest';
import {
  dictionaries,
  getDictionary,
  localePathMap,
  localizedPath,
  resolveLocale,
  translationKeyDifferences,
} from './dictionaries';

describe('internationalization foundations', () => {
  it('resolves the language from the URL, defaulting to Spanish', () => {
    expect(resolveLocale('/')).toBe('es');
    expect(resolveLocale('/gl/servizos')).toBe('gl');
    expect(resolveLocale('/en/services')).toBe('en');
    expect(resolveLocale('/enough')).toBe('es');
  });

  it('creates locale-prefixed paths while keeping Spanish unprefixed', () => {
    expect(localizedPath('es', 'servicios')).toBe('/servicios/');
    expect(localizedPath('gl', '/servizos/')).toBe('/gl/servizos/');
    expect(localePathMap({ es: 'trabajos/demo', en: 'work/demo' })).toEqual({
      es: '/trabajos/demo/',
      gl: undefined,
      en: '/en/work/demo/',
    });
  });

  it('provides complete locale dictionaries with matching nested keys', () => {
    expect(getDictionary('gl').theme.dark).toBe('Escuro');
    expect(translationKeyDifferences(dictionaries.es, dictionaries.gl)).toEqual(
      [],
    );
    expect(translationKeyDifferences(dictionaries.es, dictionaries.en)).toEqual(
      [],
    );
    expect(
      translationKeyDifferences(
        { nav: { home: '', about: '' } },
        { nav: { home: '' } },
      ),
    ).toEqual(['nav.about']);
  });
});
