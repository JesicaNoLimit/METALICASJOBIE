import { describe, expect, it } from 'vitest';
import { translationKeyDifferences } from './dictionaries';
import { getContactLegal, getContactLegalSource } from './contact-legal';
import { getLegalCopy, getLegalCopySource } from './legal-copy';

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

  it('preserves six contact FAQs and exposes the new legal structure per locale', () => {
    for (const locale of ['es', 'gl', 'en'] as const) {
      const translated = getContactLegal(locale);
      expect(translated.contact.faqs).toHaveLength(6);
      expect(translated.legal.sections).toHaveLength(4);
      expect(
        new Set(translated.legal.sections.map((section) => section.id)).size,
      ).toBe(4);
    }
  });
});

describe('legal page copy', () => {
  it('keeps legal page structure equivalent across locales', () => {
    const source = getLegalCopySource();
    for (const locale of ['gl', 'en'] as const) {
      expect(translationKeyDifferences(source, getLegalCopy(locale))).toEqual(
        [],
      );
      expect(
        getLegalCopy(locale).sections.map((section) => section.id),
      ).toEqual(source.sections.map((section) => section.id));
      expect(
        getLegalCopy(locale).sections.flatMap((section) =>
          section.blocks.map((block) => block.id),
        ),
      ).toEqual(
        source.sections.flatMap((section) =>
          section.blocks.map((block) => block.id),
        ),
      );
    }
  });

  it('provides one adaptation notice and the required policy topics', () => {
    for (const locale of ['es', 'gl', 'en'] as const) {
      const legal = getLegalCopy(locale);
      expect(legal.notice.length).toBeGreaterThan(100);
      expect(legal.sections).toHaveLength(4);
      const blockIds = legal.sections.flatMap((section) =>
        section.blocks.map((block) => block.id),
      );
      expect(new Set(blockIds).size).toBe(blockIds.length);
      expect(blockIds).toEqual(
        expect.arrayContaining([
          'scope',
          'owner',
          'use',
          'intellectual-property',
          'controller',
          'principles',
          'purposes',
          'retention',
          'recipients',
          'user-rights',
          'security',
          'policy-updates',
          'theme-preference',
          'configurator',
          'ai-visualisations',
        ]),
      );
    }
  });

  it('describes the verified browser behavior without claiming a real recipient', () => {
    const spanish = getLegalCopy('es');
    const content = spanish.sections
      .flatMap((section) =>
        section.blocks.map(
          (block) => `${block.title} ${block.body} ${block.points.join(' ')}`,
        ),
      )
      .join(' ');
    expect(content).toContain('no transmite ni registra la solicitud');
    expect(content).toContain('jobie-theme-preference');
    expect(content).toContain('no se encontraron rastreadores publicitarios');
    expect(content).toContain(
      'no publica esos datos porque no se han verificado',
    );
  });
});
