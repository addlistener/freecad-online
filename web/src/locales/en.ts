export default {
  seo: {
    title: "FreeCAD Online: Run FreeCAD in a Browser (No Install, 2026)",
    description:
      "FreeCAD has no official online version. Here is how to run the real FreeCAD in your browser — what works, what breaks, and when the desktop app is still the better choice.",
    ogDescription:
      "FreeCAD has no official online version. Run the real FreeCAD in your browser — what works, what breaks, and when desktop is better.",
    twitterDescription:
      "FreeCAD has no official online version. Run the real app in your browser — no install.",
    ogImageAlt: "FreeCAD online — run FreeCAD in your browser with no install",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "How",
    limits: "Limits",
    compare: "Compare",
    faq: "FAQ",
    launch: "Launch →",
    menu: "Menu",
    close: "Close",
    ariaPrimary: "Primary",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Language",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "Run the real FreeCAD in your browser. No install, no account — same OpenCASCADE kernel, same workbenches, same Python.",
    cta: "Launch FreeCAD in your browser",
    meta: "Desktop Chrome or Edge 137+ · LGPL-2.1+ · free",
    windowChrome: "freecad.online / app — WebAssembly build 1.1.3",
    screenshotAlt: "FreeCAD running in a browser tab",
  },
  shortAnswer: {
    eyebrow: "The short answer",
    title: "Official FreeCAD is desktop only. This is the browser build.",
    item1Strong: "No official online version.",
    item1Rest:
      "The FreeCAD project ships builds for Windows, macOS and Linux. There is no browser download on freecad.org.",
    item2Strong: "“FreeCAD online” here means a community WebAssembly build",
    item2Rest:
      "of FreeCAD’s own source that runs locally in your tab — not a remote desktop stream, and not a lightweight viewer.",
    item3Strong: "It is the real program.",
    item3Rest:
      "Same geometry kernel, same workbenches, same embedded Python — the same code you would get from the installer, compiled to a different target.",
  },
  how: {
    eyebrow: "Get started",
    title: "How to open FreeCAD in your browser",
    step1Strong: "Open the editor.",
    step1Rest:
      "Use the launch button above. Nothing installs, and there is no plugin to approve.",
    step2Strong: "Wait for the first load.",
    step2RestBefore: "The engine is roughly",
    step2Size: "115 MB",
    step2RestAfter:
      "and downloads when you start. Later visits load from local cache instead of the network.",
    step3Strong: "Start modelling.",
    step3RestBefore:
      "Create a new document and pick a workbench (Part Design, Sketcher, Draft), or open an existing",
    step3Fcstd: "FCStd",
    step3RestMid: "project or",
    step3Step: "STEP",
    step3RestAfter: "file.",
    step4Strong: "Save by downloading.",
    step4RestBefore:
      "Work stays in the tab until you export it — download the",
    step4Fcstd: "FCStd",
    step4RestAfter: "before you close the tab.",
    noteBefore: "Use desktop",
    noteBrowser: "Chrome or Edge 137+",
    noteAfter:
      ". Firefox, Safari and mobile browsers cannot run this build — they lack the WebAssembly feature it depends on, so the launcher refuses to start rather than half-working.",
  },
  limits: {
    eyebrow: "Capabilities",
    title: "What works, and what doesn’t",
    worksTitle: "Works",
    worksBody:
      "Sketch-and-constrain parametric modelling with the full feature tree, Part and Part Design booleans and fillets, Draft geometry, BIM/Arch objects, the embedded Python console, importing STEP/IGES and meshes, the add-on manager.",
    hasLimitsTitle: "Has limits",
    limit1Strong: "Browser, not OS.",
    limit1Rest: "Chrome or Edge 137+ only, desktop only.",
    limit2Strong: "Memory ceiling of 16 GB",
    limit2Rest:
      "for the whole document — plenty for parts, tight for very large assemblies.",
    limit3Strong: "FEM is real but single-threaded.",
    limit3Rest:
      "Gmsh meshing and CalculiX solving run in the tab; big studies take longer than on the desktop app.",
    limit4Strong: "One version behind.",
    limit4RestBefore: "The browser build tracks",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", while the desktop release moves faster. Anything added in between is missing.",
    limit5Strong: "No local file system.",
    limit5Rest:
      "Files come in through a picker and leave through a download. Everything lives in the tab’s memory.",
  },
  compare: {
    eyebrow: "Trade-offs",
    title: "FreeCAD online vs. the desktop download",
    colBrowser: "Browser build",
    colDesktop: "Desktop FreeCAD",
    rowInstall: "Install",
    rowInstallBrowser: "None",
    rowInstallDesktop: "Windows / macOS / Linux installer",
    rowFirstRun: "First run",
    rowFirstRunBrowser: "~115 MB download in the tab",
    rowFirstRunDesktop: "Full install, then instant",
    rowVersion: "Version",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Latest desktop release",
    rowMulti: "Multi-threaded solving",
    rowMultiBrowser: "No (CalculiX single-threaded)",
    rowMultiDesktop: "Yes",
    rowOffline: "Works offline",
    rowOfflineBrowser: "Only after the engine is cached",
    rowOfflineDesktop: "Always",
    rowPlugins: "Plugins / macros",
    rowPluginsBrowser: "Add-on manager in the tab",
    rowPluginsDesktop: "Full",
    rowGpu: "GPU / 3D mouse",
    rowGpuBrowser: "Limited",
    rowGpuDesktop: "Full",
    ruleStrong: "Rule of thumb:",
    ruleBefore:
      "for FEM, huge assemblies, or production work, install the",
    ruleDesktopLink: "desktop build",
    ruleAfter:
      ". To look at a model, tweak a sketch, or try FreeCAD on a locked-down machine, the browser build is enough.",
    ruleFcstd: "FCStd",
    ruleEither: "files open in either.",
  },
  faq: {
    eyebrow: "Questions",
    title: "FAQ",
    q1: "Is there an official FreeCAD online version?",
    a1: "No. The FreeCAD project publishes desktop builds for Windows, macOS and Linux only. Every “FreeCAD online” you find is either a community WebAssembly build of FreeCAD’s source or a remote desktop session.",
    q2: "Is FreeCAD online free?",
    a2: "Yes. FreeCAD is open source under LGPL-2.1-or-later, and the browser build runs locally in your tab. No account, no subscription, no export watermark.",
    q3: "Do I need to install or sign up for anything?",
    a3: "No. Open the editor and wait for the engine to load. There is nothing to install and no plugin to approve.",
    q4: "Which browsers work?",
    a4: "Desktop Chrome 137+ and Edge 137+. Firefox and Safari are missing the WebAssembly feature the build relies on, and mobile browsers are not supported.",
    q5: "Why is the first load so slow?",
    a5: "The whole CAD kernel and Python interpreter have to download — about 115 MB. After the first visit the engine is cached and start-up is much faster.",
    q6: "Where are my files stored?",
    a6: "In the tab. Nothing is uploaded: you import a file, edit it, and download the result as FCStd. If you close the tab without downloading, the work is gone — export before you leave.",
    q7: "Does it open STEP files?",
    a7: "Yes. STEP and other interchange formats import into the browser build, and FCStd projects open with their full history tree.",
    q8: "Can I use it offline?",
    a8: "Once the engine is cached, a reload usually works without a connection. Do not count on it for field work — the desktop app is the reliable offline option.",
    q9: "Is this affiliated with the FreeCAD project?",
    a9: "No. FreeCAD itself is developed by the FreeCAD community; this site and the build it launches are independent and not endorsed by the project. Report bugs to the build’s own issue tracker, not to FreeCAD upstream.",
  },
  footer: {
    tagline:
      "Community WebAssembly build · not affiliated with the FreeCAD project",
    licenses: "Licenses",
    source: "Source",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Run the real FreeCAD application in your browser via WebAssembly. No official online version exists; this is a community build. Nothing to install; files stay on your machine.",
  },
} as const;
