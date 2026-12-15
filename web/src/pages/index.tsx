import Head from "next/head";
import Script from "next/script";
import { Hero } from "~/components/Hero";
import { LandingBody } from "~/components/LandingBody";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteHeader } from "~/components/SiteHeader";
import { useEnginePrefetch } from "~/hooks/useEnginePrefetch";

const SITE = "https://freecad.online";
const TITLE = "FreeCAD Online: Run FreeCAD in a Browser (No Install, 2026)";
const DESC =
  "FreeCAD has no official online version. Here is how to run the real FreeCAD in your browser — what works, what breaks, and when the desktop app is still the better choice.";

export default function HomePage() {
  const { status, label, warm } = useEnginePrefetch();

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={`${SITE}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FreeCAD online" />
        <meta property="og:title" content={TITLE} />
        <meta
          property="og:description"
          content="FreeCAD has no official online version. Run the real FreeCAD in your browser — what works, what breaks, and when desktop is better."
        />
        <meta property="og:url" content={`${SITE}/`} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="FreeCAD online — run FreeCAD in your browser with no install"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta
          name="twitter:description"
          content="FreeCAD has no official online version. Run the real app in your browser — no install."
        />
        <meta name="twitter:image" content={`${SITE}/og.png`} />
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
