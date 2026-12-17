import {
  allLocaleStrList,
  DEFAULT_LOCALE,
  pathLocaleSource,
} from "./locale-meta.cjs";

export { allLocaleStrList, DEFAULT_LOCALE, pathLocaleSource };

export type LocaleStr = (typeof allLocaleStrList)[number];

export const narrowLocaleString = (
  str: string | undefined,
): LocaleStr | undefined => {
  if (str && (allLocaleStrList as readonly string[]).includes(str)) {
    return str as LocaleStr;
  }
  return undefined;
};

export function buildLocalizedPath(locale: string, path: string): string {
  const normalized = path === "/" ? "" : path;
  if (locale === DEFAULT_LOCALE) {
    return normalized || "/";
  }
  return `/${locale}${normalized}`;
}

/** Strip a leading `/{locale}` segment from a path (keeps query/hash out — pass path-only). */
export function stripPathLocale(asPath: string): string {
  const pathOnly = asPath.split(/[?#]/, 1)[0] ?? asPath;

  for (const locale of [...allLocaleStrList].sort(
    (a, b) => b.length - a.length,
  )) {
    if (pathOnly === `/${locale}`) {
      return "/";
    }
    if (pathOnly.startsWith(`/${locale}/`)) {
      return pathOnly.slice(`/${locale}`.length) || "/";
    }
  }

  return pathOnly || "/";
}

export function getLocaleFromPathname(pathname: string): LocaleStr {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return narrowLocaleString(firstSegment) ?? DEFAULT_LOCALE;
}
