import { Head, Html, Main, NextScript } from "next/document";

const SITE = "https://freecad.online";

const SOFTWARE_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreeCAD online",
  alternateName: ["FreeCAD Online", "freecad-web"],
  url: `${SITE}/`,
  description:
    "Run the real FreeCAD application in your browser via WebAssembly. No official online version exists; this is a community build. Nothing to install; files stay on your machine.",
  image: `${SITE}/og.png`,
  applicationCategory: "DesignApplication",
  applicationSubCategory: "CAD",
  operatingSystem: "Web browser (desktop Chrome or Edge 137+)",
  browserRequirements: "Requires WebAssembly and JSPI. Desktop Chrome or Edge 137+.",
  softwareVersion: "1.1.3",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  license: "https://www.gnu.org/licenses/lgpl-2.1.html",
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is there an official FreeCAD online version?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The FreeCAD project publishes desktop builds for Windows, macOS and Linux only. Every FreeCAD online you find is either a community WebAssembly build of FreeCAD’s source or a remote desktop session.",
      },
    },
    {
      "@type": "Question",
      name: "Is FreeCAD online free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. FreeCAD is open source under LGPL-2.1-or-later, and the browser build runs locally in your tab. No account, no subscription, no export watermark.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to install or sign up for anything?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Open the page and wait for the engine to load. There is nothing to install and no plugin to approve.",
      },
    },
    {
      "@type": "Question",
      name: "Which browsers work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Desktop Chrome 137+ and Edge 137+. Firefox and Safari are missing the WebAssembly feature the build relies on, and mobile browsers are not supported.",
      },
    },
    {
      "@type": "Question",
      name: "Why is the first load so slow?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The whole CAD kernel and Python interpreter have to download — about 115 MB. After the first visit the engine is cached and start-up is much faster.",
      },
    },
    {
      "@type": "Question",
      name: "Where are my files stored?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In the tab. Nothing is uploaded: you import a file, edit it, and download the result as FCStd. If you close the tab without downloading, the work is gone — export before you leave.",
      },
    },
    {
      "@type": "Question",
      name: "Does it open STEP files?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, STEP and other interchange formats import into the browser build, and FCStd projects open with their full history tree.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use it offline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once the engine is cached, a reload usually works without a connection. Do not count on it for field work — the desktop app is the reliable offline option.",
      },
    },
    {
      "@type": "Question",
      name: "Is this affiliated with the FreeCAD project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. FreeCAD itself is developed by the FreeCAD community; this page and the build linked from it are independent and not endorsed by the project.",
      },
    },
  ],
};

export default function Document() {
  return (
    <Html lang="en">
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
