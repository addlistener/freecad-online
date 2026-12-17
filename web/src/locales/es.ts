export default {
  seo: {
    title:
      "FreeCAD Online: ejecuta FreeCAD en el navegador (sin instalación, 2026)",
    description:
      "No hay una versión oficial de FreeCAD online. Así puedes ejecutar el FreeCAD real en el navegador: qué funciona, qué no, y cuándo la app de escritorio sigue siendo mejor.",
    ogDescription:
      "No hay una versión oficial de FreeCAD online. Ejecuta el FreeCAD real en el navegador: qué funciona, qué no, y cuándo el escritorio es mejor.",
    twitterDescription:
      "No hay una versión oficial de FreeCAD online. Ejecuta la app real en el navegador — sin instalación.",
    ogImageAlt:
      "FreeCAD online — ejecuta FreeCAD en el navegador sin instalación",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Cómo",
    limits: "Límites",
    compare: "Comparar",
    faq: "FAQ",
    launch: "Abrir →",
    menu: "Menú",
    close: "Cerrar",
    ariaPrimary: "Navegación principal",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Idioma",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "El FreeCAD real en tu navegador. Sin instalación, sin cuenta: el mismo núcleo OpenCASCADE, los mismos workbenches, el mismo Python.",
    cta: "Abrir FreeCAD en el navegador",
    meta: "Chrome o Edge de escritorio 137+ · LGPL-2.1+ · gratis",
    windowChrome: "freecad.online / app — build WebAssembly 1.1.3",
    screenshotAlt: "FreeCAD en una pestaña del navegador",
  },
  shortAnswer: {
    eyebrow: "En resumen",
    title:
      "FreeCAD oficial es solo de escritorio. Este es el build del navegador.",
    item1Strong: "No hay versión oficial online.",
    item1Rest:
      "El proyecto FreeCAD publica builds para Windows, macOS y Linux. No hay descarga para navegador en freecad.org.",
    item2Strong:
      "«FreeCAD online» aquí significa un build WebAssembly de la comunidad",
    item2Rest:
      "del código fuente de FreeCAD que corre localmente en tu pestaña: no un escritorio remoto ni un visor ligero.",
    item3Strong: "Es el programa real.",
    item3Rest:
      "El mismo núcleo geométrico, los mismos workbenches, el mismo Python embebido: el mismo código del instalador, compilado para otro destino.",
  },
  how: {
    eyebrow: "Empezar",
    title: "Cómo abrir FreeCAD en el navegador",
    step1Strong: "Abre el editor.",
    step1Rest:
      "Usa el botón de lanzamiento de arriba. No se instala nada y no hay plugin que aprobar.",
    step2Strong: "Espera la primera carga.",
    step2RestBefore: "El motor pesa unos",
    step2Size: "115 MB",
    step2RestAfter:
      "y se descarga al iniciar. Las visitas posteriores cargan desde la caché local en lugar de la red.",
    step3Strong: "Empieza a modelar.",
    step3RestBefore:
      "Crea un documento nuevo y elige un workbench (Part Design, Sketcher, Draft), o abre un proyecto",
    step3Fcstd: "FCStd",
    step3RestMid: "existente o un archivo",
    step3Step: "STEP",
    step3RestAfter: ".",
    step4Strong: "Guarda descargando.",
    step4RestBefore:
      "El trabajo permanece en la pestaña hasta que exportes: descarga el",
    step4Fcstd: "FCStd",
    step4RestAfter: "antes de cerrar la pestaña.",
    noteBefore: "Usa",
    noteBrowser: "Chrome o Edge 137+",
    noteAfter:
      " de escritorio. Firefox, Safari y los navegadores móviles no pueden ejecutar este build: les falta la función WebAssembly necesaria, así que el lanzador se niega a arrancar en lugar de funcionar a medias.",
  },
  limits: {
    eyebrow: "Capacidades",
    title: "Qué funciona y qué no",
    worksTitle: "Funciona",
    worksBody:
      "Modelado paramétrico con árbol de funciones completo, booleanos y filetes Part / Part Design, geometría Draft, objetos BIM/Arch, consola Python embebida, importación STEP/IGES y mallas, gestor de complementos.",
    hasLimitsTitle: "Tiene límites",
    limit1Strong: "Navegador, no sistema operativo.",
    limit1Rest: "Solo Chrome o Edge 137+, solo escritorio.",
    limit2Strong: "Tope de memoria de 16 GB",
    limit2Rest:
      "para todo el documento: sobra para piezas, justo para ensamblajes muy grandes.",
    limit3Strong: "El FEM es real pero de un solo hilo.",
    limit3Rest:
      "El mallado Gmsh y la resolución CalculiX corren en la pestaña; los estudios grandes tardan más que en la app de escritorio.",
    limit4Strong: "Una versión por detrás.",
    limit4RestBefore: "El build del navegador sigue",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", mientras la versión de escritorio avanza más rápido. Lo añadido entre medias falta.",
    limit5Strong: "Sin sistema de archivos local.",
    limit5Rest:
      "Los archivos entran con un selector y salen con una descarga. Todo vive en la memoria de la pestaña.",
  },
  compare: {
    eyebrow: "Compensaciones",
    title: "FreeCAD online vs. descarga de escritorio",
    colBrowser: "Build del navegador",
    colDesktop: "FreeCAD de escritorio",
    rowInstall: "Instalación",
    rowInstallBrowser: "Ninguna",
    rowInstallDesktop: "Instalador Windows / macOS / Linux",
    rowFirstRun: "Primera ejecución",
    rowFirstRunBrowser: "~115 MB de descarga en la pestaña",
    rowFirstRunDesktop: "Instalación completa, luego instantáneo",
    rowVersion: "Versión",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Última versión de escritorio",
    rowMulti: "Resolución multihilo",
    rowMultiBrowser: "No (CalculiX de un solo hilo)",
    rowMultiDesktop: "Sí",
    rowOffline: "Funciona sin conexión",
    rowOfflineBrowser: "Solo tras cachear el motor",
    rowOfflineDesktop: "Siempre",
    rowPlugins: "Plugins / macros",
    rowPluginsBrowser: "Gestor de complementos en la pestaña",
    rowPluginsDesktop: "Completo",
    rowGpu: "GPU / ratón 3D",
    rowGpuBrowser: "Limitado",
    rowGpuDesktop: "Completo",
    ruleStrong: "Regla práctica:",
    ruleBefore:
      "para FEM, ensamblajes enormes o trabajo de producción, instala el",
    ruleDesktopLink: "build de escritorio",
    ruleAfter:
      ". Para mirar un modelo, ajustar un boceto o probar FreeCAD en una máquina bloqueada, el build del navegador basta.",
    ruleFcstd: "FCStd",
    ruleEither: "se abren en ambos.",
  },
  faq: {
    eyebrow: "Preguntas",
    title: "FAQ",
    q1: "¿Hay una versión oficial de FreeCAD online?",
    a1: "No. El proyecto FreeCAD solo publica builds de escritorio para Windows, macOS y Linux. Cualquier «FreeCAD online» que encuentres es un build WebAssembly de la comunidad del código fuente de FreeCAD o una sesión de escritorio remoto.",
    q2: "¿FreeCAD online es gratis?",
    a2: "Sí. FreeCAD es de código abierto bajo LGPL-2.1-or-later, y el build del navegador corre localmente en tu pestaña. Sin cuenta, sin suscripción, sin marca de agua al exportar.",
    q3: "¿Necesito instalar o registrarme?",
    a3: "No. Abre el editor y espera a que cargue el motor. No hay nada que instalar ni plugin que aprobar.",
    q4: "¿Qué navegadores funcionan?",
    a4: "Chrome 137+ y Edge 137+ de escritorio. Firefox y Safari carecen de la función WebAssembly necesaria; los navegadores móviles no están soportados.",
    q5: "¿Por qué la primera carga es tan lenta?",
    a5: "Hay que descargar todo el núcleo CAD y el intérprete de Python: unos 115 MB. Tras la primera visita el motor queda en caché y el arranque es mucho más rápido.",
    q6: "¿Dónde se guardan mis archivos?",
    a6: "En la pestaña. No se sube nada: importas un archivo, lo editas y descargas el resultado como FCStd. Si cierras la pestaña sin descargar, el trabajo se pierde: exporta antes de irte.",
    q7: "¿Abre archivos STEP?",
    a7: "Sí. STEP y otros formatos de intercambio se importan en el build del navegador, y los proyectos FCStd se abren con su árbol de historial completo.",
    q8: "¿Puedo usarlo sin conexión?",
    a8: "Una vez cacheado el motor, un recarga suele funcionar sin conexión. No cuentes con ello en campo: la app de escritorio es la opción offline fiable.",
    q9: "¿Está afiliado al proyecto FreeCAD?",
    a9: "No. FreeCAD lo desarrolla la comunidad FreeCAD; este sitio y el build que lanza son independientes y no están respaldados por el proyecto. Reporta errores al rastreador del build, no al upstream de FreeCAD.",
  },
  footer: {
    tagline:
      "Build WebAssembly de la comunidad · no afiliado al proyecto FreeCAD",
    licenses: "Licencias",
    source: "Código",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Ejecuta la aplicación FreeCAD real en el navegador vía WebAssembly. No existe una versión oficial online; este es un build de la comunidad. Nada que instalar; los archivos se quedan en tu máquina.",
  },
} as const;
