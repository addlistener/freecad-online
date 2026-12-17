export default {
  seo: {
    title: "FreeCAD Online：ブラウザでFreeCADを起動（インストール不要、2026）",
    description:
      "公式のFreeCADオンライン版はありません。本物のFreeCADをブラウザで動かす方法 — 何が動くか、何が動かないか、デスクトップの方がよい場合はいつか。",
    ogDescription:
      "公式のFreeCADオンライン版はありません。本物のFreeCADをブラウザで — 何が動くか、何が動かないか、デスクトップの方がよいとき。",
    twitterDescription:
      "公式のFreeCADオンライン版はありません。本物のアプリをブラウザで — インストール不要。",
    ogImageAlt: "FreeCAD online — インストール不要でブラウザのFreeCAD",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "使い方",
    limits: "制限",
    compare: "比較",
    faq: "FAQ",
    launch: "起動 →",
    menu: "メニュー",
    close: "閉じる",
    ariaPrimary: "メインナビゲーション",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "言語",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "本物のFreeCADをブラウザで。インストールもアカウントも不要 — 同じOpenCASCADEカーネル、同じワークベンチ、同じPython。",
    cta: "ブラウザでFreeCADを起動",
    meta: "デスクトップ版 Chrome または Edge 137+ · LGPL-2.1+ · 無料",
    windowChrome: "freecad.online / app — WebAssembly ビルド 1.1.3",
    screenshotAlt: "ブラウザタブで動くFreeCAD",
  },
  shortAnswer: {
    eyebrow: "要点",
    title: "公式FreeCADはデスクトップのみ。これはブラウザ版ビルドです。",
    item1Strong: "公式のオンライン版はありません。",
    item1Rest:
      "FreeCADプロジェクトはWindows・macOS・Linux向けビルドを公開しています。freecad.orgにブラウザ用ダウンロードはありません。",
    item2Strong: "ここでの「FreeCAD online」はコミュニティのWebAssemblyビルド",
    item2Rest:
      "で、FreeCAD本体のソースをタブ内でローカル実行します — リモートデスクトップでも軽量ビューアでもありません。",
    item3Strong: "本物のプログラムです。",
    item3Rest:
      "同じジオメトリカーネル、同じワークベンチ、同じ組み込みPython — インストーラと同じコードを別ターゲット向けにコンパイルしたものです。",
  },
  how: {
    eyebrow: "はじめに",
    title: "ブラウザでFreeCADを開く方法",
    step1Strong: "エディタを開く。",
    step1Rest:
      "上の起動ボタンを使います。インストールはなく、承認するプラグインもありません。",
    step2Strong: "初回の読み込みを待つ。",
    step2RestBefore: "エンジンは約",
    step2Size: "115 MB",
    step2RestAfter:
      "で、開始時にダウンロードされます。以降の訪問はネットワークではなくローカルキャッシュから読み込みます。",
    step3Strong: "モデリングを始める。",
    step3RestBefore:
      "新規ドキュメントを作りワークベンチ（Part Design、Sketcher、Draft）を選ぶか、既存の",
    step3Fcstd: "FCStd",
    step3RestMid: "プロジェクトまたは",
    step3Step: "STEP",
    step3RestAfter: "ファイルを開きます。",
    step4Strong: "ダウンロードで保存。",
    step4RestBefore:
      "作業はエクスポートするまでタブ内に残ります — タブを閉じる前に",
    step4Fcstd: "FCStd",
    step4RestAfter: "をダウンロードしてください。",
    noteBefore: "デスクトップの",
    noteBrowser: "Chrome または Edge 137+",
    noteAfter:
      "を使ってください。Firefox、Safari、モバイルブラウザはこのビルドを実行できません — 必要なWebAssembly機能がないため、半端に動くより起動を拒否します。",
  },
  limits: {
    eyebrow: "機能",
    title: "動くものと動かないもの",
    worksTitle: "動く",
    worksBody:
      "フル機能ツリーのスケッチ制約パラメトリックモデリング、Part / Part Designのブールとフィレット、Draftジオメトリ、BIM/Archオブジェクト、組み込みPythonコンソール、STEP/IGESとメッシュのインポート、アドオンマネージャ。",
    hasLimitsTitle: "制限あり",
    limit1Strong: "OSではなくブラウザ。",
    limit1Rest: "ChromeまたはEdge 137+のみ、デスクトップのみ。",
    limit2Strong: "メモリ上限16 GB",
    limit2Rest:
      "がドキュメント全体に適用 — 部品には十分、非常に大きなアセンブリには厳しい。",
    limit3Strong: "FEMは本物だがシングルスレッド。",
    limit3Rest:
      "GmshメッシュとCalculiX求解はタブ内で実行；大きな解析はデスクトップアプリより時間がかかります。",
    limit4Strong: "バージョンが一つ遅れ。",
    limit4RestBefore: "ブラウザビルドは",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      "に追従し、デスクトップ版の方が速く進みます。その間に追加されたものはありません。",
    limit5Strong: "ローカルファイルシステムなし。",
    limit5Rest:
      "ファイルはピッカーで入り、ダウンロードで出ます。すべてタブのメモリ上にあります。",
  },
  compare: {
    eyebrow: "トレードオフ",
    title: "FreeCAD online vs. デスクトップ版",
    colBrowser: "ブラウザビルド",
    colDesktop: "デスクトップFreeCAD",
    rowInstall: "インストール",
    rowInstallBrowser: "なし",
    rowInstallDesktop: "Windows / macOS / Linux インストーラ",
    rowFirstRun: "初回起動",
    rowFirstRunBrowser: "タブ内で約115 MBのダウンロード",
    rowFirstRunDesktop: "フルインストール後は即時",
    rowVersion: "バージョン",
    rowVersionBrowser: "1.1.3（WebAssembly）",
    rowVersionDesktop: "最新デスクトップ版",
    rowMulti: "マルチスレッド求解",
    rowMultiBrowser: "不可（CalculiXシングルスレッド）",
    rowMultiDesktop: "可",
    rowOffline: "オフライン",
    rowOfflineBrowser: "エンジンキャッシュ後のみ",
    rowOfflineDesktop: "常時",
    rowPlugins: "プラグイン / マクロ",
    rowPluginsBrowser: "タブ内のアドオンマネージャ",
    rowPluginsDesktop: "フル",
    rowGpu: "GPU / 3Dマウス",
    rowGpuBrowser: "制限あり",
    rowGpuDesktop: "フル",
    ruleStrong: "目安：",
    ruleBefore: "FEM・巨大アセンブリ・本番作業には",
    ruleDesktopLink: "デスクトップ版",
    ruleAfter:
      "をインストール。モデル確認、スケッチ調整、ロックダウン環境での試用にはブラウザビルドで十分。",
    ruleFcstd: "FCStd",
    ruleEither: "はどちらでも開けます。",
  },
  faq: {
    eyebrow: "質問",
    title: "FAQ",
    q1: "公式のFreeCADオンライン版はありますか？",
    a1: "いいえ。FreeCADプロジェクトはWindows・macOS・Linux向けのデスクトップビルドのみを公開しています。「FreeCAD online」はコミュニティのWebAssemblyビルドか、リモートデスクトップセッションのいずれかです。",
    q2: "FreeCAD onlineは無料ですか？",
    a2: "はい。FreeCADはLGPL-2.1-or-laterのオープンソースで、ブラウザビルドはタブ内でローカル実行されます。アカウント・サブスク・エクスポート透かしはありません。",
    q3: "インストールや登録は必要ですか？",
    a3: "いいえ。エディタを開いてエンジンの読み込みを待つだけです。インストールも、承認するプラグインもありません。",
    q4: "どのブラウザが使えますか？",
    a4: "デスクトップのChrome 137+とEdge 137+。FirefoxとSafariには必要なWebAssembly機能がなく、モバイルブラウザは未対応です。",
    q5: "初回の読み込みが遅いのはなぜ？",
    a5: "CADカーネル全体とPythonインタプリタをダウンロードする必要があるため — 約115 MB。初回以降はエンジンがキャッシュされ、起動が大幅に速くなります。",
    q6: "ファイルはどこに保存されますか？",
    a6: "タブ内です。アップロードはありません。ファイルをインポートし編集し、FCStdとしてダウンロードします。ダウンロードせずにタブを閉じると作業は消えます — 離れる前にエクスポートしてください。",
    q7: "STEPファイルを開けますか？",
    a7: "はい。STEPなど交換フォーマットはブラウザビルドにインポートでき、FCStdプロジェクトはフル履歴ツリー付きで開きます。",
    q8: "オフラインで使えますか？",
    a8: "エンジンがキャッシュされていれば、再読み込みは通常接続なしで動きます。現場作業には頼らないでください — オフラインはデスクトップアプリが確実です。",
    q9: "FreeCADプロジェクトと関係がありますか？",
    a9: "いいえ。FreeCAD本体はFreeCADコミュニティが開発しています。このサイトと起動するビルドは独立しており、プロジェクトの公式ではありません。バグはアップストリームではなくビルド側のトラッカーへ。",
  },
  footer: {
    tagline:
      "コミュニティWebAssemblyビルド · FreeCADプロジェクト非公式",
    licenses: "ライセンス",
    source: "ソース",
    editor: "エディタ",
  },
  schema: {
    softwareDescription:
      "WebAssembly経由で本物のFreeCADアプリをブラウザで実行。公式オンライン版はなく、コミュニティビルドです。インストール不要；ファイルは端末に残ります。",
  },
} as const;
