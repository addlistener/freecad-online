export default {
  seo: {
    title: "FreeCAD Online: FreeCAD im Browser starten (ohne Installation, 2026)",
    description:
      "Es gibt keine offizielle FreeCAD-Online-Version. So starten Sie das echte FreeCAD im Browser — was funktioniert, was nicht, und wann die Desktop-App die bessere Wahl bleibt.",
    ogDescription:
      "Es gibt keine offizielle FreeCAD-Online-Version. Starten Sie das echte FreeCAD im Browser — was funktioniert, was nicht, und wann Desktop besser ist.",
    twitterDescription:
      "Es gibt keine offizielle FreeCAD-Online-Version. Starten Sie die echte App im Browser — ohne Installation.",
    ogImageAlt:
      "FreeCAD online — FreeCAD im Browser starten, ohne Installation",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Anleitung",
    limits: "Grenzen",
    compare: "Vergleich",
    faq: "FAQ",
    launch: "Starten →",
    menu: "Menü",
    close: "Schließen",
    ariaPrimary: "Hauptnavigation",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Sprache",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "Das echte FreeCAD im Browser. Keine Installation, kein Konto — derselbe OpenCASCADE-Kernel, dieselben Workbenches, dasselbe Python.",
    cta: "FreeCAD im Browser starten",
    meta: "Desktop Chrome oder Edge 137+ · LGPL-2.1+ · kostenlos",
    windowChrome: "freecad.online / app — WebAssembly-Build 1.1.3",
    screenshotAlt: "FreeCAD in einem Browser-Tab",
  },
  shortAnswer: {
    eyebrow: "Kurz gesagt",
    title:
      "Offizielles FreeCAD gibt es nur für den Desktop. Das hier ist der Browser-Build.",
    item1Strong: "Keine offizielle Online-Version.",
    item1Rest:
      "Das FreeCAD-Projekt liefert Builds für Windows, macOS und Linux. Auf freecad.org gibt es keinen Browser-Download.",
    item2Strong:
      "„FreeCAD online“ meint hier einen Community-WebAssembly-Build",
    item2Rest:
      "des FreeCAD-Quellcodes, der lokal in Ihrem Tab läuft — kein Remote-Desktop und kein leichter Viewer.",
    item3Strong: "Es ist das echte Programm.",
    item3Rest:
      "Derselbe Geometrie-Kernel, dieselben Workbenches, dasselbe eingebettete Python — derselbe Code wie im Installer, nur für ein anderes Ziel kompiliert.",
  },
  how: {
    eyebrow: "Erste Schritte",
    title: "So öffnen Sie FreeCAD im Browser",
    step1Strong: "Editor öffnen.",
    step1Rest:
      "Nutzen Sie den Start-Button oben. Es wird nichts installiert, und es gibt kein Plugin freizugeben.",
    step2Strong: "Auf den ersten Ladevorgang warten.",
    step2RestBefore: "Die Engine ist etwa",
    step2Size: "115 MB",
    step2RestAfter:
      "groß und wird beim Start heruntergeladen. Spätere Besuche laden aus dem lokalen Cache statt aus dem Netz.",
    step3Strong: "Modellieren beginnen.",
    step3RestBefore:
      "Erstellen Sie ein neues Dokument und wählen Sie eine Workbench (Part Design, Sketcher, Draft), oder öffnen Sie ein vorhandenes",
    step3Fcstd: "FCStd",
    step3RestMid: "-Projekt oder eine",
    step3Step: "STEP",
    step3RestAfter: "-Datei.",
    step4Strong: "Durch Download speichern.",
    step4RestBefore:
      "Die Arbeit bleibt im Tab, bis Sie exportieren — laden Sie die",
    step4Fcstd: "FCStd",
    step4RestAfter: "herunter, bevor Sie den Tab schließen.",
    noteBefore: "Nutzen Sie Desktop-",
    noteBrowser: "Chrome oder Edge 137+",
    noteAfter:
      ". Firefox, Safari und mobile Browser können diesen Build nicht ausführen — ihnen fehlt die benötigte WebAssembly-Funktion, daher startet der Launcher lieber gar nicht als halb.",
  },
  limits: {
    eyebrow: "Funktionen",
    title: "Was funktioniert — und was nicht",
    worksTitle: "Funktioniert",
    worksBody:
      "Parametrisches Skizzieren mit vollständiger Feature-Historie, Part- und Part-Design-Booleans und Verrundungen, Draft-Geometrie, BIM/Arch-Objekte, die eingebettete Python-Konsole, Import von STEP/IGES und Meshes, der Add-on-Manager.",
    hasLimitsTitle: "Hat Grenzen",
    limit1Strong: "Browser, nicht Betriebssystem.",
    limit1Rest: "Nur Chrome oder Edge 137+, nur Desktop.",
    limit2Strong: "Speicherobergrenze 16 GB",
    limit2Rest:
      "für das gesamte Dokument — ausreichend für Teile, eng für sehr große Baugruppen.",
    limit3Strong: "FEM ist echt, aber single-threaded.",
    limit3Rest:
      "Gmsh-Vernetzung und CalculiX-Lösen laufen im Tab; große Studien dauern länger als in der Desktop-App.",
    limit4Strong: "Eine Version hinterher.",
    limit4RestBefore: "Der Browser-Build folgt",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", während die Desktop-Version schneller voranschreitet. Alles dazwischen fehlt.",
    limit5Strong: "Kein lokales Dateisystem.",
    limit5Rest:
      "Dateien kommen über einen Dateiauswahl-Dialog und verlassen den Tab per Download. Alles liegt im Speicher des Tabs.",
  },
  compare: {
    eyebrow: "Abwägung",
    title: "FreeCAD online vs. Desktop-Download",
    colBrowser: "Browser-Build",
    colDesktop: "Desktop-FreeCAD",
    rowInstall: "Installation",
    rowInstallBrowser: "Keine",
    rowInstallDesktop: "Installer für Windows / macOS / Linux",
    rowFirstRun: "Erster Start",
    rowFirstRunBrowser: "~115 MB Download im Tab",
    rowFirstRunDesktop: "Vollinstallation, danach sofort",
    rowVersion: "Version",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Aktuelle Desktop-Version",
    rowMulti: "Mehrthread-Lösen",
    rowMultiBrowser: "Nein (CalculiX single-threaded)",
    rowMultiDesktop: "Ja",
    rowOffline: "Offline nutzbar",
    rowOfflineBrowser: "Nur nach Cache der Engine",
    rowOfflineDesktop: "Immer",
    rowPlugins: "Plugins / Makros",
    rowPluginsBrowser: "Add-on-Manager im Tab",
    rowPluginsDesktop: "Voll",
    rowGpu: "GPU / 3D-Maus",
    rowGpuBrowser: "Eingeschränkt",
    rowGpuDesktop: "Voll",
    ruleStrong: "Faustregel:",
    ruleBefore:
      "für FEM, riesige Baugruppen oder Produktionsarbeit die",
    ruleDesktopLink: "Desktop-Version",
    ruleAfter:
      "installieren. Zum Anschauen eines Modells, Anpassen einer Skizze oder Ausprobieren von FreeCAD auf einem gesperrten Rechner reicht der Browser-Build.",
    ruleFcstd: "FCStd",
    ruleEither: "-Dateien öffnen in beiden.",
  },
  faq: {
    eyebrow: "Fragen",
    title: "FAQ",
    q1: "Gibt es eine offizielle FreeCAD-Online-Version?",
    a1: "Nein. Das FreeCAD-Projekt veröffentlicht nur Desktop-Builds für Windows, macOS und Linux. Jedes „FreeCAD online“, das Sie finden, ist entweder ein Community-WebAssembly-Build des FreeCAD-Quellcodes oder eine Remote-Desktop-Sitzung.",
    q2: "Ist FreeCAD online kostenlos?",
    a2: "Ja. FreeCAD ist Open Source unter LGPL-2.1-or-later, und der Browser-Build läuft lokal in Ihrem Tab. Kein Konto, kein Abo, kein Export-Wasserzeichen.",
    q3: "Muss ich etwas installieren oder mich anmelden?",
    a3: "Nein. Öffnen Sie den Editor und warten Sie, bis die Engine geladen ist. Es gibt nichts zu installieren und kein Plugin freizugeben.",
    q4: "Welche Browser funktionieren?",
    a4: "Desktop Chrome 137+ und Edge 137+. Firefox und Safari fehlen die WebAssembly-Funktion, auf die der Build angewiesen ist; mobile Browser werden nicht unterstützt.",
    q5: "Warum ist der erste Ladevorgang so langsam?",
    a5: "Der gesamte CAD-Kernel und der Python-Interpreter müssen heruntergeladen werden — etwa 115 MB. Nach dem ersten Besuch ist die Engine gecacht und der Start deutlich schneller.",
    q6: "Wo werden meine Dateien gespeichert?",
    a6: "Im Tab. Nichts wird hochgeladen: Sie importieren eine Datei, bearbeiten sie und laden das Ergebnis als FCStd herunter. Schließen Sie den Tab ohne Download, ist die Arbeit weg — exportieren Sie vorher.",
    q7: "Kann es STEP-Dateien öffnen?",
    a7: "Ja. STEP und andere Austauschformate importieren in den Browser-Build, und FCStd-Projekte öffnen mit vollständiger Historie.",
    q8: "Kann ich es offline nutzen?",
    a8: "Sobald die Engine gecacht ist, funktioniert ein Neuladen meist ohne Verbindung. Verlassen Sie sich nicht darauf für Außeneinsätze — die Desktop-App ist die zuverlässige Offline-Option.",
    q9: "Ist das mit dem FreeCAD-Projekt verbunden?",
    a9: "Nein. FreeCAD selbst wird von der FreeCAD-Community entwickelt; diese Seite und der Build, den sie startet, sind unabhängig und nicht vom Projekt empfohlen. Melden Sie Bugs dem Issue-Tracker des Builds, nicht Upstream.",
  },
  footer: {
    tagline:
      "Community-WebAssembly-Build · nicht mit dem FreeCAD-Projekt verbunden",
    licenses: "Lizenzen",
    source: "Quellcode",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Starten Sie die echte FreeCAD-Anwendung im Browser per WebAssembly. Es gibt keine offizielle Online-Version; dies ist ein Community-Build. Nichts zu installieren; Dateien bleiben auf Ihrem Gerät.",
  },
} as const;
