export {
  allLocaleStrList,
  buildLocalizedPath,
  DEFAULT_LOCALE,
  getLocaleFromPathname,
  type LocaleStr,
  narrowLocaleString,
  pathLocaleSource,
  stripPathLocale,
} from "~/lib/path-locale";

export const allLoadedForServer = {
  en: () => import("./en"),
  ja: () => import("./ja"),
  ko: () => import("./ko"),
  es: () => import("./es"),
  "pt-br": () => import("./pt-br"),
  id: () => import("./id"),
  "zh-cn": () => import("./zh-cn"),
  "zh-tw": () => import("./zh-tw"),
  fr: () => import("./fr"),
  de: () => import("./de"),
  ru: () => import("./ru"),
  ar: () => import("./ar"),
  it: () => import("./it"),
} satisfies Record<
  import("~/lib/path-locale").LocaleStr,
  () => Promise<{ default: unknown }>
>;

export const localeDisplayNames: Record<
  import("~/lib/path-locale").LocaleStr,
  string
> = {
  en: "English",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  "pt-br": "Português do Brasil",
  id: "Bahasa Indonesia",
  "zh-cn": "简体中文",
  "zh-tw": "繁體中文",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
  ar: "العربية",
  it: "Italiano",
};

/** Path locale → BCP47 hrefLang (Google prefers region casing). */
export function hrefLangForLocale(
  locale: import("~/lib/path-locale").LocaleStr,
): string {
  if (locale === "zh-cn") return "zh-CN";
  if (locale === "zh-tw") return "zh-TW";
  if (locale === "pt-br") return "pt-BR";
  return locale;
}
