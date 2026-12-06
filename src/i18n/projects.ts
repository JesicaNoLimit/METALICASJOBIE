import type { CollectionEntry } from 'astro:content';
import type { Locale } from './dictionaries';
import { getPagePath } from './routes';

export type ProjectRouteEntry = {
  data: Pick<
    CollectionEntry<'projects'>['data'],
    | 'projectId'
    | 'translationGroupId'
    | 'locale'
    | 'slug'
    | 'published'
    | 'categoryIds'
    | 'serviceId'
  >;
};
export type ProjectPathMap = Record<string, Partial<Record<Locale, string>>>;

export const projectOrder = [
  'suspended-staircase',
  'industrial-loft',
  'modular-pergola',
  'modular-structure',
  'horizon-railing',
  'precision-part',
] as const;

export const projectCategoryIds = [
  'doors-windows',
  'railings-stairs',
  'metal-structures',
  'repair-fabrication',
] as const;

export function resolveProjectCategory(
  candidate: string | null | undefined,
  categoryIds: readonly string[],
): string {
  return candidate && categoryIds.includes(candidate) ? candidate : 'all';
}

export function buildProjectPathMap(
  entries: readonly ProjectRouteEntry[],
): ProjectPathMap {
  const paths: ProjectPathMap = {};
  for (const entry of entries) {
    if (!entry.data.published) continue;
    paths[entry.data.projectId] ??= {};
    paths[entry.data.projectId][entry.data.locale] =
      `${getPagePath(entry.data.locale, 'portfolio')}${entry.data.slug}/`;
  }
  return paths;
}

export function getProjectPath(
  paths: ProjectPathMap,
  locale: Locale,
  projectId: string,
): string | undefined {
  return paths[projectId]?.[locale];
}

type LocalizedProject = ProjectRouteEntry;

type LocalizedCategory = {
  data: { categoryId: string; locale: Locale };
};

type LocalizedService = {
  data: Pick<
    CollectionEntry<'services'>['data'],
    'serviceId' | 'categoryId' | 'locale' | 'published'
  >;
};

export function validateProjectRelations(
  projects: readonly LocalizedProject[],
  categories: readonly LocalizedCategory[],
  services: readonly LocalizedService[],
): void {
  const published = projects.filter((project) => project.data.published);
  const projectsById = new Map<string, LocalizedProject[]>();
  for (const project of published) {
    const records = projectsById.get(project.data.projectId) ?? [];
    records.push(project);
    projectsById.set(project.data.projectId, records);

    if (project.data.translationGroupId !== project.data.projectId) {
      throw new Error(
        `Project ${project.data.projectId} must use its stable ID as translationGroupId.`,
      );
    }
    const categoryId = project.data.categoryIds[0];
    if (!categoryId || project.data.categoryIds.length !== 1) {
      throw new Error(
        `Project ${project.data.projectId} must have exactly one primary category.`,
      );
    }
    const category = categories.find(
      (entry) =>
        entry.data.categoryId === categoryId &&
        entry.data.locale === project.data.locale,
    );
    if (!category) {
      throw new Error(
        `Project ${project.data.projectId} has no ${project.data.locale} category ${categoryId}.`,
      );
    }
    if (!project.data.serviceId) {
      throw new Error(`Project ${project.data.projectId} has no serviceId.`);
    }
    const service = services.find(
      (entry) =>
        entry.data.published &&
        entry.data.serviceId === project.data.serviceId &&
        entry.data.locale === project.data.locale,
    );
    if (!service || service.data.categoryId !== categoryId) {
      throw new Error(
        `Project ${project.data.projectId} has no matching published service ${project.data.serviceId} in ${project.data.locale}.`,
      );
    }
  }

  for (const [projectId, records] of projectsById) {
    const locales = records.map((entry) => entry.data.locale);
    if (
      new Set(locales).size !== locales.length ||
      !(['es', 'gl', 'en'] as const).every((locale) => locales.includes(locale))
    ) {
      throw new Error(
        `Project ${projectId} must have exactly one published entry in es, gl, and en.`,
      );
    }
    if (
      new Set(records.map((entry) => entry.data.slug)).size !== records.length
    ) {
      throw new Error(`Project ${projectId} must use unique localized slugs.`);
    }
  }
}

export function isValidProjectId(
  candidate: string | null | undefined,
  projects: readonly LocalizedProject[],
): candidate is string {
  return Boolean(
    candidate &&
    projects.some(
      (project) =>
        project.data.published && project.data.projectId === candidate,
    ),
  );
}

export function projectQuotePath(
  locale: Locale,
  projectId: string,
  projects: readonly LocalizedProject[],
): string {
  const project = projects.find(
    (entry) => entry.data.published && entry.data.projectId === projectId,
  );
  if (!project?.data.serviceId) return getPagePath(locale, 'quote');
  const query = new URLSearchParams({
    serviceId: project.data.serviceId,
    projectId,
  });
  return `${getPagePath(locale, 'quote')}?${query.toString()}`;
}

export function resolveProjectQuoteContext(
  params: URLSearchParams,
  projects: readonly LocalizedProject[],
): { serviceId: string; projectId: string } | undefined {
  const currentProject = params.get('projectId');
  const legacyProject = params.get('project');
  const currentService = params.get('serviceId');
  const legacyService = params.get('service');
  if (
    (currentProject && legacyProject && currentProject !== legacyProject) ||
    (currentService && legacyService && currentService !== legacyService)
  )
    return undefined;
  const projectId = currentProject ?? legacyProject;
  if (!isValidProjectId(projectId, projects)) return undefined;
  const project = projects.find((entry) => entry.data.projectId === projectId);
  if (
    !project?.data.serviceId ||
    (currentService ?? legacyService) !== project.data.serviceId
  )
    return undefined;
  return { projectId, serviceId: project.data.serviceId };
}
