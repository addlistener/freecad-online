export default {
  seo: {
    title:
      "FreeCAD Online: execute o FreeCAD no navegador (sem instalação, 2026)",
    description:
      "Não existe versão oficial do FreeCAD online. Veja como rodar o FreeCAD de verdade no navegador — o que funciona, o que falha e quando o app desktop ainda é a melhor escolha.",
    ogDescription:
      "Não existe versão oficial do FreeCAD online. Rode o FreeCAD de verdade no navegador — o que funciona, o que falha e quando o desktop é melhor.",
    twitterDescription:
      "Não existe versão oficial do FreeCAD online. Rode o app de verdade no navegador — sem instalação.",
    ogImageAlt:
      "FreeCAD online — execute o FreeCAD no navegador sem instalação",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Como",
    limits: "Limites",
    compare: "Comparar",
    faq: "FAQ",
    launch: "Abrir →",
    menu: "Menu",
    close: "Fechar",
    ariaPrimary: "Navegação principal",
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
      "O FreeCAD de verdade no navegador. Sem instalação, sem conta — mesmo kernel OpenCASCADE, mesmos workbenches, mesmo Python.",
    cta: "Abrir FreeCAD no navegador",
    meta: "Chrome ou Edge desktop 137+ · LGPL-2.1+ · grátis",
    windowChrome: "freecad.online / app — build WebAssembly 1.1.3",
    screenshotAlt: "FreeCAD em uma aba do navegador",
  },
  shortAnswer: {
    eyebrow: "Em resumo",
    title:
      "O FreeCAD oficial é só desktop. Este é o build para navegador.",
    item1Strong: "Não há versão oficial online.",
    item1Rest:
      "O projeto FreeCAD publica builds para Windows, macOS e Linux. Não há download para navegador em freecad.org.",
    item2Strong:
      "“FreeCAD online” aqui significa um build WebAssembly da comunidade",
    item2Rest:
      "do código-fonte do FreeCAD que roda localmente na sua aba — não um desktop remoto nem um visualizador leve.",
    item3Strong: "É o programa de verdade.",
    item3Rest:
      "Mesmo kernel geométrico, mesmos workbenches, mesmo Python embutido — o mesmo código do instalador, compilado para outro alvo.",
  },
  how: {
    eyebrow: "Começar",
    title: "Como abrir o FreeCAD no navegador",
    step1Strong: "Abra o editor.",
    step1Rest:
      "Use o botão de lançamento acima. Nada é instalado e não há plugin para aprovar.",
    step2Strong: "Espere o primeiro carregamento.",
    step2RestBefore: "O motor tem cerca de",
    step2Size: "115 MB",
    step2RestAfter:
      "e baixa quando você inicia. Visitas posteriores carregam do cache local em vez da rede.",
    step3Strong: "Comece a modelar.",
    step3RestBefore:
      "Crie um novo documento e escolha um workbench (Part Design, Sketcher, Draft), ou abra um projeto",
    step3Fcstd: "FCStd",
    step3RestMid: "existente ou um arquivo",
    step3Step: "STEP",
    step3RestAfter: ".",
    step4Strong: "Salve baixando.",
    step4RestBefore:
      "O trabalho fica na aba até você exportar — baixe o",
    step4Fcstd: "FCStd",
    step4RestAfter: "antes de fechar a aba.",
    noteBefore: "Use",
    noteBrowser: "Chrome ou Edge 137+",
    noteAfter:
      " no desktop. Firefox, Safari e navegadores móveis não conseguem rodar este build — falta o recurso WebAssembly necessário, então o launcher recusa iniciar em vez de funcionar pela metade.",
  },
  limits: {
    eyebrow: "Capacidades",
    title: "O que funciona e o que não funciona",
    worksTitle: "Funciona",
    worksBody:
      "Modelagem paramétrica com árvore de recursos completa, booleanos e filetes Part / Part Design, geometria Draft, objetos BIM/Arch, console Python embutido, importação STEP/IGES e malhas, gerenciador de add-ons.",
    hasLimitsTitle: "Tem limites",
    limit1Strong: "Navegador, não sistema operacional.",
    limit1Rest: "Somente Chrome ou Edge 137+, somente desktop.",
    limit2Strong: "Teto de memória de 16 GB",
    limit2Rest:
      "para o documento inteiro — sobra para peças, apertado para montagens muito grandes.",
    limit3Strong: "FEM é real, mas single-thread.",
    limit3Rest:
      "Malha Gmsh e resolução CalculiX rodam na aba; estudos grandes demoram mais que no app desktop.",
    limit4Strong: "Uma versão atrás.",
    limit4RestBefore: "O build do navegador acompanha o",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", enquanto o release desktop avança mais rápido. Tudo adicionado no meio falta.",
    limit5Strong: "Sem sistema de arquivos local.",
    limit5Rest:
      "Arquivos entram por um seletor e saem por download. Tudo vive na memória da aba.",
  },
  compare: {
    eyebrow: "Trade-offs",
    title: "FreeCAD online vs. download desktop",
    colBrowser: "Build do navegador",
    colDesktop: "FreeCAD desktop",
    rowInstall: "Instalação",
    rowInstallBrowser: "Nenhuma",
    rowInstallDesktop: "Instalador Windows / macOS / Linux",
    rowFirstRun: "Primeira execução",
    rowFirstRunBrowser: "~115 MB baixados na aba",
    rowFirstRunDesktop: "Instalação completa, depois imediato",
    rowVersion: "Versão",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Último release desktop",
    rowMulti: "Resolução multithread",
    rowMultiBrowser: "Não (CalculiX single-thread)",
    rowMultiDesktop: "Sim",
    rowOffline: "Funciona offline",
    rowOfflineBrowser: "Só depois que o motor está em cache",
    rowOfflineDesktop: "Sempre",
    rowPlugins: "Plugins / macros",
    rowPluginsBrowser: "Gerenciador de add-ons na aba",
    rowPluginsDesktop: "Completo",
    rowGpu: "GPU / mouse 3D",
    rowGpuBrowser: "Limitado",
    rowGpuDesktop: "Completo",
    ruleStrong: "Regra prática:",
    ruleBefore:
      "para FEM, montagens enormes ou trabalho de produção, instale o",
    ruleDesktopLink: "build desktop",
    ruleAfter:
      ". Para ver um modelo, ajustar um sketch ou experimentar o FreeCAD em uma máquina bloqueada, o build do navegador basta.",
    ruleFcstd: "FCStd",
    ruleEither: "abrem em ambos.",
  },
  faq: {
    eyebrow: "Perguntas",
    title: "FAQ",
    q1: "Existe uma versão oficial do FreeCAD online?",
    a1: "Não. O projeto FreeCAD publica apenas builds desktop para Windows, macOS e Linux. Todo “FreeCAD online” que você encontra é um build WebAssembly da comunidade do código-fonte do FreeCAD ou uma sessão de desktop remoto.",
    q2: "O FreeCAD online é grátis?",
    a2: "Sim. O FreeCAD é open source sob LGPL-2.1-or-later, e o build do navegador roda localmente na sua aba. Sem conta, sem assinatura, sem marca d’água na exportação.",
    q3: "Preciso instalar ou me cadastrar?",
    a3: "Não. Abra o editor e espere o motor carregar. Não há nada para instalar nem plugin para aprovar.",
    q4: "Quais navegadores funcionam?",
    a4: "Chrome 137+ e Edge 137+ no desktop. Firefox e Safari não têm o recurso WebAssembly necessário; navegadores móveis não são suportados.",
    q5: "Por que o primeiro carregamento é tão lento?",
    a5: "Todo o kernel CAD e o interpretador Python precisam baixar — cerca de 115 MB. Depois da primeira visita o motor fica em cache e a inicialização é bem mais rápida.",
    q6: "Onde meus arquivos são armazenados?",
    a6: "Na aba. Nada é enviado: você importa um arquivo, edita e baixa o resultado como FCStd. Se fechar a aba sem baixar, o trabalho some — exporte antes de sair.",
    q7: "Abre arquivos STEP?",
    a7: "Sim. STEP e outros formatos de intercâmbio importam no build do navegador, e projetos FCStd abrem com a árvore de histórico completa.",
    q8: "Posso usar offline?",
    a8: "Com o motor em cache, um reload costuma funcionar sem conexão. Não conte com isso em campo — o app desktop é a opção offline confiável.",
    q9: "Isto é afiliado ao projeto FreeCAD?",
    a9: "Não. O FreeCAD é desenvolvido pela comunidade FreeCAD; este site e o build que ele inicia são independentes e não endossados pelo projeto. Relate bugs no rastreador do build, não no upstream do FreeCAD.",
  },
  footer: {
    tagline:
      "Build WebAssembly da comunidade · não afiliado ao projeto FreeCAD",
    licenses: "Licenças",
    source: "Código",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Execute o aplicativo FreeCAD de verdade no navegador via WebAssembly. Não existe versão oficial online; este é um build da comunidade. Nada para instalar; os arquivos ficam na sua máquina.",
  },
} as const;
