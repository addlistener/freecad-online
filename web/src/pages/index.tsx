import Head from "next/head";
import Script from "next/script";
import { Hero } from "~/components/Hero";
import { LandingBody } from "~/components/LandingBody";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteHeader } from "~/components/SiteHeader";
import { useEnginePrefetch } from "~/hooks/useEnginePrefetch";
import { absoluteUrl } from "~/lib/site";
import {
  allLocaleStrList,
  buildLocalizedPath,
  hrefLangForLocale,
  useCurrentLocale,
  useScopedI18n,
} from "~/locales";

export { getStaticPropsLocale as getStaticProps } from "~/locales";

export default function HomePage() {
  const { status, label, warm } = useEnginePrefetch();
  const seo = useScopedI18n("seo");
  const faq = useScopedI18n("faq");
  const schema = useScopedI18n("schema");
  const locale = useCurrentLocale();
  const canonical = absoluteUrl(buildLocalizedPath(locale, "/"));

  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: seo("siteName"),
    alternateName: ["FreeCAD Online", "freecad-web"],
    url: canonical,
    description: schema("softwareDescription"),
    image: absoluteUrl("/og.png"),
    applicationCategory: "DesignApplication",
    applicationSubCategory: "CAD",
    operatingSystem: "Web browser (desktop Chrome or Edge 137+)",
    browserRequirements:
      "Requires WebAssembly and JSPI. Desktop Chrome or Edge 137+.",
    softwareVersion: "1.1.3",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    license: "https://www.gnu.org/licenses/lgpl-2.1.html",
    inLanguage: hrefLangForLocale(locale),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: hrefLangForLocale(locale),
    mainEntity: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
      "@type": "Question",
      name: faq(`q${n}`),
      acceptedAnswer: {
        "@type": "Answer",
        text: faq(`a${n}`),
      },
    })),
  };

  return (
    <>
      <Head>
        <title>{seo("title")}</title>
        <meta name="description" content={seo("description")} />
        <link rel="canonical" href={canonical} />
        {allLocaleStrList.map((item) => (
          <link
            key={item}
            rel="alternate"
            hrefLang={hrefLangForLocale(item)}
            href={absoluteUrl(buildLocalizedPath(item, "/"))}
          />
        ))}
        <link
          rel="alternate"
          hrefLang="x-default"
          href={absoluteUrl("/")}
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={seo("siteName")} />
        <meta property="og:title" content={seo("title")} />
        <meta property="og:description" content={seo("ogDescription")} />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={hrefLangForLocale(locale).replace("-", "_")} />
        <meta property="og:image" content={absoluteUrl("/og.png")} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seo("ogImageAlt")} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo("title")} />
        <meta
          name="twitter:description"
          content={seo("twitterDescription")}
        />
        <meta name="twitter:image" content={absoluteUrl("/og.png")} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      </Head>

      <Script src="/engine-prefetch.js" strategy="afterInteractive" />

      <SiteHeader onWarmEngine={warm} />
      <main>
        <Hero
          prefetchStatus={status}
          prefetchLabel={label}
          onWarmEngine={warm}
        />
        <LandingBody />
      </main>
      <SiteFooter />
    </>
  );
}
