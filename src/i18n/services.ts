import type { CollectionEntry } from 'astro:content';
import type { Locale } from './dictionaries';
import { getPagePath } from './routes';

export type ServiceRouteEntry = Pick<CollectionEntry<'services'>, 'data'>;
export type ServicePathMap = Record<string, Partial<Record<Locale, string>>>;
export const serviceOrder = [
  'doors-windows',
  'railings-stairs',
  'metal-structures',
  'repair-fabrication',
] as const;

export function buildServicePathMap(
  entries: readonly ServiceRouteEntry[],
): ServicePathMap {
  const paths: ServicePathMap = {};
  for (const entry of entries) {
    if (!entry.data.published) continue;
    paths[entry.data.serviceId] ??= {};
    paths[entry.data.serviceId][entry.data.locale] =
      `${getPagePath(entry.data.locale, 'services')}${entry.data.slug}/`;
  }
  return paths;
}

export function getServicePath(
  paths: ServicePathMap,
  locale: Locale,
  serviceId: string,
): string | undefined {
  return paths[serviceId]?.[locale];
}

export function isValidServiceId(
  candidate: string | null | undefined,
  serviceIds: readonly string[],
): candidate is string {
  return Boolean(candidate && serviceIds.includes(candidate));
}

export function serviceQuotePath(
  locale: Locale,
  serviceId: string,
  serviceIds: readonly string[],
): string {
  const base = getPagePath(locale, 'quote');
  if (!isValidServiceId(serviceId, serviceIds)) return base;
  const query = new URLSearchParams({ serviceId });
  return `${base}?${query.toString()}`;
}

export function resolveServiceQuoteContext(
  params: URLSearchParams,
  serviceIds: readonly string[],
): string | undefined {
  const current = params.get('serviceId');
  const legacy = params.get('service');
  if (current && legacy && current !== legacy) return undefined;
  const candidate = current ?? legacy;
  return isValidServiceId(candidate, serviceIds) ? candidate : undefined;
}
