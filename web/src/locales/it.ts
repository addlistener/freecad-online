export default {
  seo: {
    title:
      "FreeCAD Online: esegui FreeCAD nel browser (senza installazione, 2026)",
    description:
      "Non esiste una versione ufficiale di FreeCAD online. Ecco come eseguire il vero FreeCAD nel browser — cosa funziona, cosa no, e quando l’app desktop resta la scelta migliore.",
    ogDescription:
      "Non esiste una versione ufficiale di FreeCAD online. Esegui il vero FreeCAD nel browser — cosa funziona, cosa no, e quando il desktop è meglio.",
    twitterDescription:
      "Non esiste una versione ufficiale di FreeCAD online. Esegui l’app vera nel browser — senza installazione.",
    ogImageAlt:
      "FreeCAD online — esegui FreeCAD nel browser senza installazione",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Guida",
    limits: "Limiti",
    compare: "Confronto",
    faq: "FAQ",
    launch: "Avvia →",
    menu: "Menu",
    close: "Chiudi",
    ariaPrimary: "Navigazione principale",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Lingua",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "Il vero FreeCAD nel browser. Niente installazione, niente account — stesso kernel OpenCASCADE, stessi workbench, stesso Python.",
    cta: "Avvia FreeCAD nel browser",
    meta: "Chrome o Edge desktop 137+ · LGPL-2.1+ · gratis",
    windowChrome: "freecad.online / app — build WebAssembly 1.1.3",
    screenshotAlt: "FreeCAD in una scheda del browser",
  },
  shortAnswer: {
    eyebrow: "In breve",
    title:
      "FreeCAD ufficiale è solo desktop. Questo è il build per browser.",
    item1Strong: "Nessuna versione ufficiale online.",
    item1Rest:
      "Il progetto FreeCAD pubblica build per Windows, macOS e Linux. Su freecad.org non c’è un download per browser.",
    item2Strong:
      "«FreeCAD online» qui indica un build WebAssembly della community",
    item2Rest:
      "del codice sorgente di FreeCAD che gira in locale nella scheda — non un desktop remoto né un visualizzatore leggero.",
    item3Strong: "È il programma vero.",
    item3Rest:
      "Stesso kernel geometrico, stessi workbench, stesso Python integrato — lo stesso codice dell’installer, compilato per un altro target.",
  },
  how: {
    eyebrow: "Per iniziare",
    title: "Come aprire FreeCAD nel browser",
    step1Strong: "Apri l’editor.",
    step1Rest:
      "Usa il pulsante di avvio sopra. Non si installa nulla e non c’è alcun plugin da approvare.",
    step2Strong: "Attendi il primo caricamento.",
    step2RestBefore: "Il motore è circa",
    step2Size: "115 MB",
    step2RestAfter:
      "e si scarica all’avvio. Le visite successive caricano dalla cache locale invece che dalla rete.",
    step3Strong: "Inizia a modellare.",
    step3RestBefore:
      "Crea un nuovo documento e scegli un workbench (Part Design, Sketcher, Draft), oppure apri un progetto",
    step3Fcstd: "FCStd",
    step3RestMid: "esistente o un file",
    step3Step: "STEP",
    step3RestAfter: ".",
    step4Strong: "Salva scaricando.",
    step4RestBefore:
      "Il lavoro resta nella scheda finché non esporti — scarica il",
    step4Fcstd: "FCStd",
    step4RestAfter: "prima di chiudere la scheda.",
    noteBefore: "Usa",
    noteBrowser: "Chrome o Edge 137+",
    noteAfter:
      " su desktop. Firefox, Safari e i browser mobili non possono eseguire questo build — manca la funzione WebAssembly richiesta, quindi il launcher rifiuta di avviarsi piuttosto che funzionare a metà.",
  },
  limits: {
    eyebrow: "Capacità",
    title: "Cosa funziona e cosa no",
    worksTitle: "Funziona",
    worksBody:
      "Modellazione parametrica con albero delle feature completo, booleani e raccordi Part / Part Design, geometria Draft, oggetti BIM/Arch, console Python integrata, import STEP/IGES e mesh, gestore degli add-on.",
    hasLimitsTitle: "Ha limiti",
    limit1Strong: "Browser, non sistema operativo.",
    limit1Rest: "Solo Chrome o Edge 137+, solo desktop.",
    limit2Strong: "Limite di memoria di 16 GB",
    limit2Rest:
      "per l’intero documento — abbondante per i pezzi, stretto per assemblaggi molto grandi.",
    limit3Strong: "Il FEM è reale ma single-thread.",
    limit3Rest:
      "La mesh Gmsh e la risoluzione CalculiX girano nella scheda; studi grandi richiedono più tempo rispetto all’app desktop.",
    limit4Strong: "Una versione indietro.",
    limit4RestBefore: "Il build browser segue",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", mentre il rilascio desktop avanza più in fretta. Tutto ciò che viene aggiunto nel frattempo manca.",
    limit5Strong: "Nessun file system locale.",
    limit5Rest:
      "I file entrano da un selettore e escono con un download. Tutto vive nella memoria della scheda.",
  },
  compare: {
    eyebrow: "Compromessi",
    title: "FreeCAD online vs. download desktop",
    colBrowser: "Build browser",
    colDesktop: "FreeCAD desktop",
    rowInstall: "Installazione",
    rowInstallBrowser: "Nessuna",
    rowInstallDesktop: "Installer Windows / macOS / Linux",
    rowFirstRun: "Primo avvio",
    rowFirstRunBrowser: "~115 MB scaricati nella scheda",
    rowFirstRunDesktop: "Installazione completa, poi immediato",
    rowVersion: "Versione",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Ultima release desktop",
    rowMulti: "Risoluzione multi-thread",
    rowMultiBrowser: "No (CalculiX single-thread)",
    rowMultiDesktop: "Sì",
    rowOffline: "Funziona offline",
    rowOfflineBrowser: "Solo dopo la cache del motore",
    rowOfflineDesktop: "Sempre",
    rowPlugins: "Plugin / macro",
    rowPluginsBrowser: "Gestore add-on nella scheda",
    rowPluginsDesktop: "Completo",
    rowGpu: "GPU / mouse 3D",
    rowGpuBrowser: "Limitato",
    rowGpuDesktop: "Completo",
    ruleStrong: "Regola pratica:",
    ruleBefore:
      "per FEM, assemblaggi enormi o lavoro di produzione, installa il",
    ruleDesktopLink: "build desktop",
    ruleAfter:
      ". Per guardare un modello, ritoccare uno sketch o provare FreeCAD su una macchina bloccata, il build browser basta.",
    ruleFcstd: "FCStd",
    ruleEither: "si aprono in entrambi.",
  },
  faq: {
    eyebrow: "Domande",
    title: "FAQ",
    q1: "Esiste una versione ufficiale di FreeCAD online?",
    a1: "No. Il progetto FreeCAD pubblica solo build desktop per Windows, macOS e Linux. Ogni «FreeCAD online» che trovi è un build WebAssembly community del codice sorgente di FreeCAD oppure una sessione desktop remota.",
    q2: "FreeCAD online è gratis?",
    a2: "Sì. FreeCAD è open source sotto LGPL-2.1-or-later e il build browser gira in locale nella scheda. Nessun account, nessun abbonamento, nessuna filigrana in export.",
    q3: "Devo installare o registrarmi?",
    a3: "No. Apri l’editor e attendi il caricamento del motore. Niente da installare e nessun plugin da approvare.",
    q4: "Quali browser funzionano?",
    a4: "Chrome 137+ e Edge 137+ su desktop. Firefox e Safari non hanno la funzione WebAssembly richiesta; i browser mobili non sono supportati.",
    q5: "Perché il primo caricamento è così lento?",
    a5: "L’intero kernel CAD e l’interprete Python devono scaricarsi — circa 115 MB. Dopo la prima visita il motore è in cache e l’avvio è molto più veloce.",
    q6: "Dove sono salvati i miei file?",
    a6: "Nella scheda. Non viene caricato nulla: importi un file, lo modifichi e scarichi il risultato come FCStd. Se chiudi la scheda senza scaricare, il lavoro è perso — esporta prima di uscire.",
    q7: "Apre i file STEP?",
    a7: "Sì. STEP e altri formati di scambio si importano nel build browser, e i progetti FCStd si aprono con l’albero di cronologia completo.",
    q8: "Posso usarlo offline?",
    a8: "Una volta che il motore è in cache, un ricaricamento di solito funziona senza connessione. Non contarci sul campo — l’app desktop è l’opzione offline affidabile.",
    q9: "È affiliato al progetto FreeCAD?",
    a9: "No. FreeCAD è sviluppato dalla community FreeCAD; questo sito e il build che avvia sono indipendenti e non endorsement dal progetto. Segnala i bug al tracker del build, non a upstream FreeCAD.",
  },
  footer: {
    tagline:
      "Build WebAssembly community · non affiliato al progetto FreeCAD",
    licenses: "Licenze",
    source: "Sorgente",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Esegui la vera applicazione FreeCAD nel browser via WebAssembly. Non esiste una versione ufficiale online; questo è un build community. Niente da installare; i file restano sul tuo dispositivo.",
  },
} as const;
