import {
  Head,
  Html,
  Main,
  NextScript,
  type DocumentContext,
  type DocumentInitialProps,
} from "next/document";
import { DEFAULT_LOCALE, getLocaleFromPathname } from "~/locales";

export default function Document({ locale }: { locale: string }) {
  return (
    <Html dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#E8E8EC" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (
  ctx: DocumentContext,
): Promise<DocumentInitialProps & { locale: string }> => {
  const initialProps = await ctx.defaultGetInitialProps(ctx);
  const pathname = ctx.asPath || ctx.pathname || "/";
  const locale = getLocaleFromPathname(pathname) || DEFAULT_LOCALE;

  return {
    ...initialProps,
    locale,
  };
};
