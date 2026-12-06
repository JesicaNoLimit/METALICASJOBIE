import { describe, expect, it } from 'vitest';
import { translationKeyDifferences } from './dictionaries';
import { getContactLegal, getContactLegalSource } from './contact-legal';

describe('contact and legal translations', () => {
  it('keeps the same content structure in all locales', () => {
    const source = getContactLegalSource();
    for (const locale of ['gl', 'en'] as const) {
      expect(
        translationKeyDifferences(
          source.contact,
          getContactLegal(locale).contact,
        ),
      ).toEqual([]);
      expect(
        translationKeyDifferences(source.legal, getContactLegal(locale).legal),
      ).toEqual([]);
    }
  });

  it('provides six FAQs and six privacy/legal sections per locale', () => {
    for (const locale of ['es', 'gl', 'en'] as const) {
      const translated = getContactLegal(locale);
      expect(translated.contact.faqs).toHaveLength(6);
      expect(translated.legal.sections).toHaveLength(7);
      expect(
        new Set(translated.legal.sections.map((section) => section.id)).size,
      ).toBe(7);
    }
  });
});
