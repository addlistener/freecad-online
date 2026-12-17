import { flattenLocale } from "next-international";
import {
  createLocaleStatics,
  createPathLocaleI18n,
} from "~/lib/path-locale";

import {
  allLoadedForServer,
  allLocaleStrList,
  DEFAULT_LOCALE,
  type LocaleStr,
  narrowLocaleString,
} from "./shared";

export {
  allLoadedForServer,
  allLocaleStrList,
  buildLocalizedPath,
  DEFAULT_LOCALE,
  getLocaleFromPathname,
  hrefLangForLocale,
  type LocaleStr,
  localeDisplayNames,
  narrowLocaleString,
  stripPathLocale,
} from "./shared";

export const {
  I18nProvider,
  useCurrentLocale,
  useI18n,
  useScopedI18n,
  LinkWithPathLocale,
} = createPathLocaleI18n<LocaleStr>();

export const {
  resolvePathLocaleFromContext,
  getStaticPropsLocale,
  getStaticPathsForPathLocale,
} = createLocaleStatics({
  locales: allLocaleStrList,
  defaultLocale: DEFAULT_LOCALE,
  narrow: narrowLocaleString,
  load: async (locale) =>
    flattenLocale(
      (await allLoadedForServer[locale]()).default as Record<string, unknown>,
    ),
});
