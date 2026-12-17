import type {
  GetStaticPaths,
  GetStaticProps,
  GetStaticPropsContext,
} from "next";
import type { BaseLocale } from "next-international";

type LocaleParamContext = {
  params?: { pathLocale?: string | string[] };
};

export function createLocaleStatics<LocaleKey extends string>(options: {
  locales: readonly LocaleKey[];
  defaultLocale: LocaleKey;
  narrow: (value: string | undefined) => LocaleKey | undefined;
  load: (locale: LocaleKey) => Promise<BaseLocale>;
}) {
  const { locales, defaultLocale, narrow, load } = options;

  function resolvePathLocaleFromContext(
    context: LocaleParamContext,
  ): LocaleKey {
    const raw = Array.isArray(context.params?.pathLocale)
      ? context.params.pathLocale[0]
      : context.params?.pathLocale;
    return narrow(raw) ?? defaultLocale;
  }

  const getStaticPropsLocale = (async (
    context: GetStaticPropsContext<{ pathLocale?: string }>,
  ) => {
    const pathLocale = resolvePathLocaleFromContext(context);
    const locale = await load(pathLocale);
    return {
      props: {
        locale,
        pathLocale,
      },
    };
  }) satisfies GetStaticProps<{
    locale: BaseLocale;
    pathLocale: LocaleKey;
  }>;

  const getStaticPathsForPathLocale: GetStaticPaths = async () => {
    return {
      paths: locales
        .filter((locale) => locale !== defaultLocale)
        .map((pathLocale) => ({
          params: { pathLocale },
        })),
      fallback: false,
    };
  };

  return {
    resolvePathLocaleFromContext,
    getStaticPropsLocale,
    getStaticPathsForPathLocale,
  };
}
