/** Shared path-prefix locales. English stays unprefixed. */
const allLocaleStrList = [
  "en",
  "ja",
  "ko",
  "es",
  "pt-br",
  "id",
  "zh-cn",
  "zh-tw",
  "fr",
  "de",
  "ru",
  "ar",
  "it",
];

const DEFAULT_LOCALE = "en";

const pathLocaleSource = allLocaleStrList
  .filter((locale) => locale !== DEFAULT_LOCALE)
  .join("|");

module.exports = {
  allLocaleStrList,
  DEFAULT_LOCALE,
  pathLocaleSource,
};
