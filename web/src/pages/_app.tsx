import type { AppProps } from "next/app";
import type { BaseLocale } from "next-international";
import { I18nProvider, type LocaleStr } from "~/locales";
import "~/styles/globals.css";

type PageProps = {
  locale?: BaseLocale;
  pathLocale?: LocaleStr;
};

export default function App({
  Component,
  pageProps,
}: AppProps<PageProps>) {
  const { locale, pathLocale, ...rest } = pageProps;

  return (
    <I18nProvider locale={locale ?? {}} localeKey={pathLocale ?? "en"}>
      <Component {...rest} locale={locale} pathLocale={pathLocale} />
    </I18nProvider>
  );
}
