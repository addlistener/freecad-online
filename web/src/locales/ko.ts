export default {
  seo: {
    title: "FreeCAD Online: 브라우저에서 FreeCAD 실행 (설치 없음, 2026)",
    description:
      "공식 FreeCAD 온라인 버전은 없습니다. 브라우저에서 진짜 FreeCAD를 실행하는 방법 — 무엇이 되고, 무엇이 안 되며, 언제 데스크톱 앱이 더 나은지.",
    ogDescription:
      "공식 FreeCAD 온라인 버전은 없습니다. 브라우저에서 진짜 FreeCAD를 — 무엇이 되고, 무엇이 안 되는지, 언제 데스크톱이 더 나은지.",
    twitterDescription:
      "공식 FreeCAD 온라인 버전은 없습니다. 브라우저에서 진짜 앱을 — 설치 없음.",
    ogImageAlt: "FreeCAD online — 설치 없이 브라우저에서 FreeCAD 실행",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "사용법",
    limits: "제한",
    compare: "비교",
    faq: "FAQ",
    launch: "실행 →",
    menu: "메뉴",
    close: "닫기",
    ariaPrimary: "주 탐색",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "언어",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "브라우저에서 진짜 FreeCAD. 설치·계정 없음 — 같은 OpenCASCADE 커널, 같은 워크벤치, 같은 Python.",
    cta: "브라우저에서 FreeCAD 실행",
    meta: "데스크톱 Chrome 또는 Edge 137+ · LGPL-2.1+ · 무료",
    windowChrome: "freecad.online / app — WebAssembly 빌드 1.1.3",
    screenshotAlt: "브라우저 탭에서 실행 중인 FreeCAD",
  },
  shortAnswer: {
    eyebrow: "한줄 요약",
    title: "공식 FreeCAD는 데스크톱 전용입니다. 이것은 브라우저 빌드입니다.",
    item1Strong: "공식 온라인 버전은 없습니다.",
    item1Rest:
      "FreeCAD 프로젝트는 Windows, macOS, Linux용 빌드만 배포합니다. freecad.org에 브라우저 다운로드는 없습니다.",
    item2Strong: "여기서 “FreeCAD online”은 커뮤니티 WebAssembly 빌드",
    item2Rest:
      "로, FreeCAD 소스 코드를 탭에서 로컬로 실행합니다 — 원격 데스크톱도, 가벼운 뷰어도 아닙니다.",
    item3Strong: "진짜 프로그램입니다.",
    item3Rest:
      "같은 지오메트리 커널, 같은 워크벤치, 같은 내장 Python — 설치 프로그램과 같은 코드를 다른 타깃으로 컴파일한 것입니다.",
  },
  how: {
    eyebrow: "시작하기",
    title: "브라우저에서 FreeCAD 여는 방법",
    step1Strong: "편집기를 엽니다.",
    step1Rest:
      "위의 실행 버튼을 사용하세요. 설치할 것도, 승인할 플러그인도 없습니다.",
    step2Strong: "첫 로딩을 기다립니다.",
    step2RestBefore: "엔진은 약",
    step2Size: "115 MB",
    step2RestAfter:
      "이며 시작할 때 다운로드됩니다. 이후 방문은 네트워크 대신 로컬 캐시에서 불러옵니다.",
    step3Strong: "모델링을 시작합니다.",
    step3RestBefore:
      "새 문서를 만들고 워크벤치(Part Design, Sketcher, Draft)를 고르거나, 기존",
    step3Fcstd: "FCStd",
    step3RestMid: "프로젝트 또는",
    step3Step: "STEP",
    step3RestAfter: "파일을 엽니다.",
    step4Strong: "다운로드로 저장합니다.",
    step4RestBefore:
      "작업은 내보낼 때까지 탭에 남습니다 — 탭을 닫기 전에",
    step4Fcstd: "FCStd",
    step4RestAfter: "를 다운로드하세요.",
    noteBefore: "데스크톱",
    noteBrowser: "Chrome 또는 Edge 137+",
    noteAfter:
      "를 사용하세요. Firefox, Safari, 모바일 브라우저는 이 빌드를 실행할 수 없습니다 — 필요한 WebAssembly 기능이 없어 반쯤 동작하기보다 실행을 거부합니다.",
  },
  limits: {
    eyebrow: "기능",
    title: "되는 것과 안 되는 것",
    worksTitle: "작동",
    worksBody:
      "전체 피처 트리가 있는 스케치·제약 파라메트릭 모델링, Part / Part Design 불리언·필렛, Draft 지오메트리, BIM/Arch 객체, 내장 Python 콘솔, STEP/IGES·메시 가져오기, 애드온 관리자.",
    hasLimitsTitle: "제한",
    limit1Strong: "OS가 아니라 브라우저.",
    limit1Rest: "Chrome 또는 Edge 137+만, 데스크톱만.",
    limit2Strong: "메모리 상한 16 GB",
    limit2Rest:
      "가 문서 전체에 적용 — 부품에는 충분, 매우 큰 어셈블리에는 빠듯합니다.",
    limit3Strong: "FEM은 진짜지만 단일 스레드.",
    limit3Rest:
      "Gmsh 메시와 CalculiX 해석이 탭에서 실행되며, 큰 해석은 데스크톱 앱보다 오래 걸립니다.",
    limit4Strong: "한 버전 뒤처짐.",
    limit4RestBefore: "브라우저 빌드는",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      "를 따르고, 데스크톱 릴리스가 더 빠릅니다. 그 사이 추가된 기능은 없습니다.",
    limit5Strong: "로컬 파일 시스템 없음.",
    limit5Rest:
      "파일은 선택기로 들어오고 다운로드로 나갑니다. 모두 탭 메모리에 있습니다.",
  },
  compare: {
    eyebrow: "트레이드오프",
    title: "FreeCAD online vs. 데스크톱 다운로드",
    colBrowser: "브라우저 빌드",
    colDesktop: "데스크톱 FreeCAD",
    rowInstall: "설치",
    rowInstallBrowser: "없음",
    rowInstallDesktop: "Windows / macOS / Linux 설치 프로그램",
    rowFirstRun: "첫 실행",
    rowFirstRunBrowser: "탭에서 ~115 MB 다운로드",
    rowFirstRunDesktop: "전체 설치 후 즉시",
    rowVersion: "버전",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "최신 데스크톱 릴리스",
    rowMulti: "멀티스레드 해석",
    rowMultiBrowser: "불가 (CalculiX 단일 스레드)",
    rowMultiDesktop: "가능",
    rowOffline: "오프라인",
    rowOfflineBrowser: "엔진 캐시 후에만",
    rowOfflineDesktop: "항상",
    rowPlugins: "플러그인 / 매크로",
    rowPluginsBrowser: "탭 내 애드온 관리자",
    rowPluginsDesktop: "전체",
    rowGpu: "GPU / 3D 마우스",
    rowGpuBrowser: "제한적",
    rowGpuDesktop: "전체",
    ruleStrong: "경험 법칙:",
    ruleBefore: "FEM, 초대형 어셈블리, 생산 작업에는",
    ruleDesktopLink: "데스크톱 빌드",
    ruleAfter:
      "를 설치하세요. 모델 확인, 스케치 수정, 잠긴 기기에서 FreeCAD 체험에는 브라우저 빌드로 충분합니다.",
    ruleFcstd: "FCStd",
    ruleEither: "는 둘 다에서 열립니다.",
  },
  faq: {
    eyebrow: "질문",
    title: "FAQ",
    q1: "공식 FreeCAD 온라인 버전이 있나요?",
    a1: "없습니다. FreeCAD 프로젝트는 Windows, macOS, Linux용 데스크톱 빌드만 배포합니다. 보이는 “FreeCAD online”은 FreeCAD 소스의 커뮤니티 WebAssembly 빌드이거나 원격 데스크톱 세션입니다.",
    q2: "FreeCAD online은 무료인가요?",
    a2: "네. FreeCAD는 LGPL-2.1-or-later 오픈 소스이며, 브라우저 빌드는 탭에서 로컬로 실행됩니다. 계정·구독·내보내기 워터마크가 없습니다.",
    q3: "설치나 가입이 필요한가요?",
    a3: "아니요. 편집기를 열고 엔진이 로드될 때까지 기다리세요. 설치할 것도, 승인할 플러그인도 없습니다.",
    q4: "어떤 브라우저가 되나요?",
    a4: "데스크톱 Chrome 137+와 Edge 137+. Firefox와 Safari는 필요한 WebAssembly 기능이 없고, 모바일 브라우저는 지원되지 않습니다.",
    q5: "첫 로딩이 왜 이렇게 느리나요?",
    a5: "전체 CAD 커널과 Python 인터프리터를 다운로드해야 합니다 — 약 115 MB. 첫 방문 후 엔진이 캐시되어 시작이 훨씬 빨라집니다.",
    q6: "파일은 어디에 저장되나요?",
    a6: "탭에 있습니다. 업로드는 없습니다. 파일을 가져와 편집하고 FCStd로 다운로드합니다. 다운로드 없이 탭을 닫으면 작업이 사라집니다 — 떠나기 전에 내보내세요.",
    q7: "STEP 파일을 열 수 있나요?",
    a7: "네. STEP 및 기타 교환 형식은 브라우저 빌드로 가져올 수 있고, FCStd 프로젝트는 전체 히스토리 트리와 함께 열립니다.",
    q8: "오프라인으로 쓸 수 있나요?",
    a8: "엔진이 캐시되면 보통 연결 없이 새로고침이 됩니다. 현장 작업에는 기대지 마세요 — 오프라인은 데스크톱 앱이 확실합니다.",
    q9: "FreeCAD 프로젝트와 관련이 있나요?",
    a9: "아니요. FreeCAD 자체는 FreeCAD 커뮤니티가 개발합니다. 이 사이트와 실행되는 빌드는 독립적이며 프로젝트 공식 지원이 아닙니다. 버그는 업스트림이 아니라 빌드 이슈 트래커에 보고하세요.",
  },
  footer: {
    tagline:
      "커뮤니티 WebAssembly 빌드 · FreeCAD 프로젝트와 무관",
    licenses: "라이선스",
    source: "소스",
    editor: "편집기",
  },
  schema: {
    softwareDescription:
      "WebAssembly로 브라우저에서 진짜 FreeCAD 앱을 실행합니다. 공식 온라인 버전은 없으며 커뮤니티 빌드입니다. 설치 없음; 파일은 기기에 남습니다.",
  },
} as const;
