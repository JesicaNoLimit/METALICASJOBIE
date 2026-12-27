import { describe, expect, it } from 'vitest';
import {
  buildProjectPathMap,
  getProjectPath,
  projectQuotePath,
  resolveProjectCategory,
  resolveProjectQuoteContext,
  validateProjectRelations,
} from './projects';

const projects = (['es', 'gl', 'en'] as const).map((locale) => ({
  data: {
    projectId: 'stair-concept',
    translationGroupId: 'stair-concept',
    locale,
    slug:
      locale === 'es'
        ? 'escalera'
        : locale === 'gl'
          ? 'escaleira'
          : 'staircase',
    published: true,
    categoryIds: ['railings-stairs'],
    serviceId: 'railings-stairs',
  },
}));
const categories = (['es', 'gl', 'en'] as const).map((locale) => ({
  data: { categoryId: 'railings-stairs', locale },
}));
const services = (['es', 'gl', 'en'] as const).map((locale) => ({
  data: {
    serviceId: 'railings-stairs',
    categoryId: 'railings-stairs',
    locale,
    published: true,
  },
}));

describe('concept project routes and relationships', () => {
  it('builds equivalent localized paths from a stable project ID and excludes drafts', () => {
    const paths = buildProjectPathMap([
      ...projects,
      { data: { ...projects[0].data, projectId: 'draft', published: false } },
    ] as never);
    expect(getProjectPath(paths, 'es', 'stair-concept')).toBe(
      '/trabajos/escalera/',
    );
    expect(getProjectPath(paths, 'gl', 'stair-concept')).toBe(
      '/gl/traballos/escaleira/',
    );
    expect(getProjectPath(paths, 'en', 'stair-concept')).toBe(
      '/en/work/staircase/',
    );
    expect(getProjectPath(paths, 'en', 'draft')).toBeUndefined();
  });

  it('validates a complete three-language service/category relation', () => {
    expect(() =>
      validateProjectRelations(projects, categories, services),
    ).not.toThrow();
    expect(() =>
      validateProjectRelations(projects.slice(0, 2), categories, services),
    ).toThrow(/exactly one published entry/);
    expect(() =>
      validateProjectRelations(projects, categories.slice(0, 2), services),
    ).toThrow(/no en category/);
    expect(() =>
      validateProjectRelations(projects, categories, services.slice(0, 2)),
    ).toThrow(/matching published service/);
  });

  it('resolves known categories and safely falls back for invalid values', () => {
    expect(
      resolveProjectCategory('railings-stairs', [
        'railings-stairs',
        'metal-structures',
      ]),
    ).toBe('railings-stairs');
    expect(
      resolveProjectCategory('https://invalid.example', ['railings-stairs']),
    ).toBe('all');
    expect(resolveProjectCategory(null, ['railings-stairs'])).toBe('all');
  });

  it('creates quote context only from a matching published project and service pair', () => {
    expect(projectQuotePath('es', 'stair-concept', projects)).toBe(
      '/presupuesto/?serviceId=railings-stairs&projectId=stair-concept',
    );
    expect(
      resolveProjectQuoteContext(
        new URLSearchParams(
          'serviceId=railings-stairs&projectId=stair-concept',
        ),
        projects,
      ),
    ).toEqual({ serviceId: 'railings-stairs', projectId: 'stair-concept' });
    expect(
      resolveProjectQuoteContext(
        new URLSearchParams('serviceId=doors-windows&projectId=stair-concept'),
        projects,
      ),
    ).toBeUndefined();
    expect(
      resolveProjectQuoteContext(
        new URLSearchParams(
          'serviceId=railings-stairs&projectId=https%3A%2F%2Finvalid.example',
        ),
        projects,
      ),
    ).toBeUndefined();
  });
});
