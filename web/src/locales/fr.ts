export default {
  seo: {
    title:
      "FreeCAD Online : lancer FreeCAD dans le navigateur (sans installation, 2026)",
    description:
      "Il n’existe pas de version officielle de FreeCAD en ligne. Voici comment lancer le vrai FreeCAD dans votre navigateur — ce qui marche, ce qui casse, et quand l’app bureau reste le meilleur choix.",
    ogDescription:
      "Il n’existe pas de version officielle de FreeCAD en ligne. Lancez le vrai FreeCAD dans le navigateur — ce qui marche, ce qui casse, et quand le bureau est mieux.",
    twitterDescription:
      "Il n’existe pas de version officielle de FreeCAD en ligne. Lancez la vraie app dans le navigateur — sans installation.",
    ogImageAlt:
      "FreeCAD online — lancez FreeCAD dans le navigateur sans installation",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Guide",
    limits: "Limites",
    compare: "Comparer",
    faq: "FAQ",
    launch: "Lancer →",
    menu: "Menu",
    close: "Fermer",
    ariaPrimary: "Navigation principale",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Langue",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "Le vrai FreeCAD dans votre navigateur. Pas d’installation, pas de compte — même noyau OpenCASCADE, mêmes ateliers, même Python.",
    cta: "Lancer FreeCAD dans le navigateur",
    meta: "Chrome ou Edge bureau 137+ · LGPL-2.1+ · gratuit",
    windowChrome: "freecad.online / app — build WebAssembly 1.1.3",
    screenshotAlt: "FreeCAD dans un onglet de navigateur",
  },
  shortAnswer: {
    eyebrow: "En bref",
    title:
      "FreeCAD officiel est uniquement bureau. Voici le build navigateur.",
    item1Strong: "Pas de version officielle en ligne.",
    item1Rest:
      "Le projet FreeCAD publie des builds pour Windows, macOS et Linux. Il n’y a pas de téléchargement navigateur sur freecad.org.",
    item2Strong:
      "« FreeCAD online » désigne ici un build WebAssembly communautaire",
    item2Rest:
      "du code source de FreeCAD qui tourne localement dans votre onglet — pas un bureau distant, ni un visualiseur léger.",
    item3Strong: "C’est le vrai programme.",
    item3Rest:
      "Même noyau géométrique, mêmes ateliers, même Python intégré — le même code que l’installateur, compilé pour une autre cible.",
  },
  how: {
    eyebrow: "Démarrer",
    title: "Ouvrir FreeCAD dans le navigateur",
    step1Strong: "Ouvrez l’éditeur.",
    step1Rest:
      "Utilisez le bouton de lancement ci-dessus. Rien ne s’installe, et aucun plugin à approuver.",
    step2Strong: "Attendez le premier chargement.",
    step2RestBefore: "Le moteur fait environ",
    step2Size: "115 Mo",
    step2RestAfter:
      "et se télécharge au démarrage. Les visites suivantes chargent depuis le cache local plutôt que le réseau.",
    step3Strong: "Commencez à modéliser.",
    step3RestBefore:
      "Créez un nouveau document et choisissez un atelier (Part Design, Sketcher, Draft), ou ouvrez un projet",
    step3Fcstd: "FCStd",
    step3RestMid: "existant ou un fichier",
    step3Step: "STEP",
    step3RestAfter: ".",
    step4Strong: "Enregistrez en téléchargeant.",
    step4RestBefore:
      "Le travail reste dans l’onglet jusqu’à l’export — téléchargez le",
    step4Fcstd: "FCStd",
    step4RestAfter: "avant de fermer l’onglet.",
    noteBefore: "Utilisez",
    noteBrowser: "Chrome ou Edge 137+",
    noteAfter:
      " sur bureau. Firefox, Safari et les navigateurs mobiles ne peuvent pas exécuter ce build — ils manquent la fonction WebAssembly requise, donc le lanceur refuse de démarrer plutôt que de fonctionner à moitié.",
  },
  limits: {
    eyebrow: "Capacités",
    title: "Ce qui marche, et ce qui ne marche pas",
    worksTitle: "Fonctionne",
    worksBody:
      "Modélisation paramétrique avec arbre de fonctions complet, booléens et congés Part / Part Design, géométrie Draft, objets BIM/Arch, console Python intégrée, import STEP/IGES et maillages, gestionnaire d’extensions.",
    hasLimitsTitle: "Limites",
    limit1Strong: "Navigateur, pas système d’exploitation.",
    limit1Rest: "Chrome ou Edge 137+ uniquement, bureau uniquement.",
    limit2Strong: "Plafond mémoire de 16 Go",
    limit2Rest:
      "pour tout le document — largement suffisant pour des pièces, serré pour de très grands assemblages.",
    limit3Strong: "Le FEM est réel mais monothread.",
    limit3Rest:
      "Le maillage Gmsh et la résolution CalculiX tournent dans l’onglet ; les grandes études prennent plus de temps que sur l’app bureau.",
    limit4Strong: "Une version de retard.",
    limit4RestBefore: "Le build navigateur suit",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", tandis que la version bureau avance plus vite. Tout ce qui est ajouté entre-temps manque.",
    limit5Strong: "Pas de système de fichiers local.",
    limit5Rest:
      "Les fichiers entrent via un sélecteur et sortent par téléchargement. Tout vit dans la mémoire de l’onglet.",
  },
  compare: {
    eyebrow: "Compromis",
    title: "FreeCAD online vs. téléchargement bureau",
    colBrowser: "Build navigateur",
    colDesktop: "FreeCAD bureau",
    rowInstall: "Installation",
    rowInstallBrowser: "Aucune",
    rowInstallDesktop: "Installateur Windows / macOS / Linux",
    rowFirstRun: "Premier lancement",
    rowFirstRunBrowser: "~115 Mo téléchargés dans l’onglet",
    rowFirstRunDesktop: "Installation complète, puis immédiat",
    rowVersion: "Version",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Dernière version bureau",
    rowMulti: "Résolution multithread",
    rowMultiBrowser: "Non (CalculiX monothread)",
    rowMultiDesktop: "Oui",
    rowOffline: "Fonctionne hors ligne",
    rowOfflineBrowser: "Seulement après mise en cache du moteur",
    rowOfflineDesktop: "Toujours",
    rowPlugins: "Plugins / macros",
    rowPluginsBrowser: "Gestionnaire d’extensions dans l’onglet",
    rowPluginsDesktop: "Complet",
    rowGpu: "GPU / souris 3D",
    rowGpuBrowser: "Limité",
    rowGpuDesktop: "Complet",
    ruleStrong: "Règle pratique :",
    ruleBefore:
      "pour le FEM, les très grands assemblages ou le travail de production, installez le",
    ruleDesktopLink: "build bureau",
    ruleAfter:
      ". Pour consulter un modèle, ajuster une esquisse ou essayer FreeCAD sur une machine verrouillée, le build navigateur suffit.",
    ruleFcstd: "FCStd",
    ruleEither: "s’ouvrent dans les deux.",
  },
  faq: {
    eyebrow: "Questions",
    title: "FAQ",
    q1: "Existe-t-il une version officielle de FreeCAD en ligne ?",
    a1: "Non. Le projet FreeCAD publie uniquement des builds bureau pour Windows, macOS et Linux. Tout « FreeCAD online » que vous trouvez est soit un build WebAssembly communautaire du code source de FreeCAD, soit une session de bureau distant.",
    q2: "FreeCAD online est-il gratuit ?",
    a2: "Oui. FreeCAD est open source sous LGPL-2.1-or-later, et le build navigateur tourne localement dans votre onglet. Pas de compte, pas d’abonnement, pas de filigrane à l’export.",
    q3: "Dois-je installer ou créer un compte ?",
    a3: "Non. Ouvrez l’éditeur et attendez le chargement du moteur. Rien à installer, aucun plugin à approuver.",
    q4: "Quels navigateurs fonctionnent ?",
    a4: "Chrome 137+ et Edge 137+ sur bureau. Firefox et Safari n’ont pas la fonction WebAssembly requise ; les navigateurs mobiles ne sont pas pris en charge.",
    q5: "Pourquoi le premier chargement est-il si lent ?",
    a5: "Tout le noyau CAO et l’interpréteur Python doivent se télécharger — environ 115 Mo. Après la première visite, le moteur est en cache et le démarrage est bien plus rapide.",
    q6: "Où sont stockés mes fichiers ?",
    a6: "Dans l’onglet. Rien n’est envoyé : vous importez un fichier, le modifiez et téléchargez le résultat en FCStd. Si vous fermez l’onglet sans télécharger, le travail est perdu — exportez avant de partir.",
    q7: "Ouvre-t-il les fichiers STEP ?",
    a7: "Oui. STEP et d’autres formats d’échange s’importent dans le build navigateur, et les projets FCStd s’ouvrent avec leur arbre d’historique complet.",
    q8: "Puis-je l’utiliser hors ligne ?",
    a8: "Une fois le moteur en cache, un rechargement fonctionne en général sans connexion. Ne comptez pas dessus sur le terrain — l’app bureau reste l’option hors ligne fiable.",
    q9: "Est-ce affilié au projet FreeCAD ?",
    a9: "Non. FreeCAD est développé par la communauté FreeCAD ; ce site et le build qu’il lance sont indépendants et non cautionnés par le projet. Signalez les bugs au suivi d’issues du build, pas en amont FreeCAD.",
  },
  footer: {
    tagline:
      "Build WebAssembly communautaire · non affilié au projet FreeCAD",
    licenses: "Licences",
    source: "Source",
    editor: "Éditeur",
  },
  schema: {
    softwareDescription:
      "Lancez la vraie application FreeCAD dans votre navigateur via WebAssembly. Aucune version officielle en ligne n’existe ; c’est un build communautaire. Rien à installer ; les fichiers restent sur votre machine.",
  },
} as const;
