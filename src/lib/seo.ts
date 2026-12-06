import type { Locale } from '../i18n/dictionaries';

export type LocalePaths = Partial<Record<Locale, string>>;

export function normalizedSiteUrl(siteUrl?: string): URL | undefined {
  if (!siteUrl) return undefined;
  try {
    const url = new URL(siteUrl);
    return url.protocol === 'https:' ||
      url.hostname === 'localhost' ||
      url.hostname === '127.0.0.1'
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

export function canonicalHref(
  siteUrl: string | undefined,
  pathname: string,
): string | undefined {
  const base = normalizedSiteUrl(siteUrl);
  if (!base) return undefined;
  return new URL(pathname.startsWith('/') ? pathname : `/${pathname}`, base)
    .href;
}

export function buildHreflangAlternates(
  siteUrl: string | undefined,
  paths: LocalePaths,
) {
  const base = normalizedSiteUrl(siteUrl);
  if (!base) return [];
  return (Object.entries(paths) as [Locale, string | undefined][])
    .filter((entry): entry is [Locale, string] => Boolean(entry[1]))
    .map(([locale, path]) => ({
      locale,
      href: canonicalHref(base.href, path)!,
    }));
}
