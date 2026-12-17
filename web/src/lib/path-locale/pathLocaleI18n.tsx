import Link, { type LinkProps } from "next/link";
import { type BaseLocale, flattenLocale } from "next-international";
import {
  type AnchorHTMLAttributes,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  type ReactNode,
  useContext,
  useMemo,
} from "react";

import { allLocaleStrList, buildLocalizedPath } from "./shared";

type FlatLocale = Record<string, string>;

type I18nContextValue = {
  localeContent: FlatLocale;
  localeKey: string;
  fallbackLocale?: FlatLocale;
};

function createT(context: I18nContextValue, scope: string | undefined) {
  const { localeContent, fallbackLocale } = context;
  const content: FlatLocale = Object.assign(
    {},
    fallbackLocale ?? {},
    localeContent,
  );
  const pluralKeys = new Set(
    Object.keys(content)
      .filter((key) => key.includes("#"))
      .map((key) => key.split("#", 1)[0]!),
  );
  const pluralRules = new Intl.PluralRules(context.localeKey);

  function getPluralKey(count: number) {
    if (count === 0) {
      return "zero";
    }
    return pluralRules.select(count);
  }

  function t(key: string, ...params: unknown[]) {
    const paramObject = params[0] as Record<string, unknown> | undefined;
    let resolvedKey = key;
    let isPlural = false;
    if (paramObject && "count" in paramObject) {
      const isPluralKey = scope
        ? pluralKeys.has(`${scope}.${key}`)
        : pluralKeys.has(key);
      if (isPluralKey) {
        resolvedKey = `${key}#${getPluralKey(paramObject.count as number)}`;
        isPlural = true;
      }
    }
    let value = scope
      ? content[`${scope}.${resolvedKey}`]
      : content[resolvedKey];
    if (!value && isPlural) {
      const baseKey = resolvedKey.split("#", 1)[0]!;
      value =
        (content[`${baseKey}#other`] as string | undefined)?.toString() ??
        resolvedKey;
    } else {
      value = (value ?? resolvedKey)?.toString();
    }
    if (!paramObject) {
      return value;
    }
    let isString = true;
    let slot = 0;
    const result = value?.split(/({[^}]*})/).map((part) => {
      const match = part.match(/^{(.*)}$/);
      if (match) {
        const param = match[1]!;
        const paramValue = paramObject[param];
        if (isValidElement(paramValue)) {
          isString = false;
          slot += 1;
          return cloneElement(paramValue, {
            key: `${String(param)}-${slot}`,
          });
        }
        return paramValue as ReactNode;
      }
      return part;
    });
    return isString ? result?.join("") : result;
  }

  return t;
}

export type TranslateFn = (key: string, ...params: unknown[]) => string;

const localePrefixPattern = new RegExp(
  `^/(${[...allLocaleStrList]
    .sort((a, b) => b.length - a.length)
    .map((locale) => locale.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})(?=/|$)`,
);

function stripLocalePrefix(href: string): string {
  const match = href.match(localePrefixPattern);
  if (!match) {
    return href;
  }
  const rest = href.slice(match[0].length);
  return rest.length > 0 ? rest : "/";
}

export function createPathLocaleI18n<LocaleKey extends string>() {
  const I18nContext = createContext<I18nContextValue | null>(null);

  function I18nProvider(props: {
    locale: BaseLocale | FlatLocale;
    localeKey: string;
    fallbackLocale?: Record<string, unknown>;
    fallback?: ReactNode;
    children: ReactNode;
  }) {
    const { locale, localeKey, fallbackLocale, fallback, children } = props;
    const flattenedFallback = useMemo(
      () => (fallbackLocale ? flattenLocale(fallbackLocale) : undefined),
      [fallbackLocale],
    );
    const value = useMemo(
      () => ({
        localeContent: locale as FlatLocale,
        localeKey,
        fallbackLocale: flattenedFallback as FlatLocale | undefined,
      }),
      [locale, localeKey, flattenedFallback],
    );

    if (fallback !== undefined && Object.keys(locale ?? {}).length === 0) {
      return <>{fallback}</>;
    }

    return (
      <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
    );
  }

  function useI18nContext() {
    const context = useContext(I18nContext);
    if (!context) {
      throw new Error("path-locale hooks must be used inside `I18nProvider`");
    }
    return context;
  }

  function useCurrentLocale(): LocaleKey {
    return useI18nContext().localeKey as LocaleKey;
  }

  function useI18n(): TranslateFn {
    const context = useI18nContext();
    return useMemo(
      () => createT(context, undefined) as unknown as TranslateFn,
      [context],
    );
  }

  function useScopedI18n(scope: string): TranslateFn {
    const context = useI18nContext();
    return useMemo(
      () => createT(context, scope) as unknown as TranslateFn,
      [context, scope],
    );
  }

  type LinkWithPathLocaleProps = Omit<LinkProps, "href"> &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
      href: string;
      children?: ReactNode;
    };

  const LinkWithPathLocale = forwardRef<
    HTMLAnchorElement,
    LinkWithPathLocaleProps
  >(function LinkWithPathLocale({ href, ...props }, ref) {
    const currentLocale = useCurrentLocale();

    if (!href.startsWith("/") || href.startsWith("//")) {
      return <Link href={href} ref={ref} {...props} />;
    }

    const normalizedHref = stripLocalePrefix(href);
    const localizedHref = buildLocalizedPath(currentLocale, normalizedHref);

    return <Link href={localizedHref} ref={ref} {...props} />;
  });

  return {
    I18nProvider,
    useCurrentLocale,
    useI18n,
    useScopedI18n,
    LinkWithPathLocale,
  };
}
