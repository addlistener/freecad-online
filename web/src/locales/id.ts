export default {
  seo: {
    title:
      "FreeCAD Online: jalankan FreeCAD di browser (tanpa instalasi, 2026)",
    description:
      "Tidak ada versi resmi FreeCAD online. Begini cara menjalankan FreeCAD asli di browser — apa yang berfungsi, apa yang tidak, dan kapan aplikasi desktop masih pilihan yang lebih baik.",
    ogDescription:
      "Tidak ada versi resmi FreeCAD online. Jalankan FreeCAD asli di browser — apa yang berfungsi, apa yang tidak, dan kapan desktop lebih baik.",
    twitterDescription:
      "Tidak ada versi resmi FreeCAD online. Jalankan aplikasi asli di browser — tanpa instalasi.",
    ogImageAlt:
      "FreeCAD online — jalankan FreeCAD di browser tanpa instalasi",
    siteName: "FreeCAD online",
  },
  nav: {
    how: "Cara",
    limits: "Batasan",
    compare: "Bandingkan",
    faq: "FAQ",
    launch: "Buka →",
    menu: "Menu",
    close: "Tutup",
    ariaPrimary: "Navigasi utama",
  },
  brand: {
    name: "FreeCAD",
    online: "online",
  },
  locale: {
    switch: "{name}",
    choose: "Bahasa",
  },
  hero: {
    ariaLabel: "FreeCAD online",
    title: "FreeCAD online.",
    subtitle:
      "FreeCAD asli di browser. Tanpa instalasi, tanpa akun — kernel OpenCASCADE yang sama, workbench yang sama, Python yang sama.",
    cta: "Jalankan FreeCAD di browser",
    meta: "Chrome atau Edge desktop 137+ · LGPL-2.1+ · gratis",
    windowChrome: "freecad.online / app — build WebAssembly 1.1.3",
    screenshotAlt: "FreeCAD di tab browser",
  },
  shortAnswer: {
    eyebrow: "Jawaban singkat",
    title:
      "FreeCAD resmi hanya untuk desktop. Ini adalah build browser.",
    item1Strong: "Tidak ada versi online resmi.",
    item1Rest:
      "Proyek FreeCAD menerbitkan build untuk Windows, macOS, dan Linux. Tidak ada unduhan browser di freecad.org.",
    item2Strong:
      "“FreeCAD online” di sini berarti build WebAssembly komunitas",
    item2Rest:
      "dari kode sumber FreeCAD yang berjalan lokal di tab Anda — bukan desktop jarak jauh, dan bukan penampil ringan.",
    item3Strong: "Ini program yang sama.",
    item3Rest:
      "Kernel geometri yang sama, workbench yang sama, Python tertanam yang sama — kode yang sama seperti installer, dikompilasi ke target lain.",
  },
  how: {
    eyebrow: "Mulai",
    title: "Cara membuka FreeCAD di browser",
    step1Strong: "Buka editor.",
    step1Rest:
      "Gunakan tombol peluncuran di atas. Tidak ada yang diinstal, dan tidak ada plugin untuk disetujui.",
    step2Strong: "Tunggu pemuatan pertama.",
    step2RestBefore: "Engine sekitar",
    step2Size: "115 MB",
    step2RestAfter:
      "dan diunduh saat Anda memulai. Kunjungan berikutnya memuat dari cache lokal, bukan jaringan.",
    step3Strong: "Mulai modelling.",
    step3RestBefore:
      "Buat dokumen baru dan pilih workbench (Part Design, Sketcher, Draft), atau buka proyek",
    step3Fcstd: "FCStd",
    step3RestMid: "yang ada atau file",
    step3Step: "STEP",
    step3RestAfter: ".",
    step4Strong: "Simpan dengan mengunduh.",
    step4RestBefore:
      "Pekerjaan tetap di tab sampai Anda mengekspor — unduh",
    step4Fcstd: "FCStd",
    step4RestAfter: "sebelum menutup tab.",
    noteBefore: "Gunakan",
    noteBrowser: "Chrome atau Edge 137+",
    noteAfter:
      " di desktop. Firefox, Safari, dan browser seluler tidak dapat menjalankan build ini — mereka kekurangan fitur WebAssembly yang dibutuhkan, jadi peluncur menolak memulai daripada bekerja setengah-setengah.",
  },
  limits: {
    eyebrow: "Kemampuan",
    title: "Apa yang berfungsi, dan apa yang tidak",
    worksTitle: "Berfungsi",
    worksBody:
      "Pemodelan parametrik sketch-and-constrain dengan pohon fitur penuh, boolean dan fillet Part / Part Design, geometri Draft, objek BIM/Arch, konsol Python tertanam, impor STEP/IGES dan mesh, manajer add-on.",
    hasLimitsTitle: "Ada batasan",
    limit1Strong: "Browser, bukan OS.",
    limit1Rest: "Hanya Chrome atau Edge 137+, hanya desktop.",
    limit2Strong: "Batas memori 16 GB",
    limit2Rest:
      "untuk seluruh dokumen — cukup untuk part, ketat untuk assembly sangat besar.",
    limit3Strong: "FEM nyata tetapi single-threaded.",
    limit3Rest:
      "Meshing Gmsh dan solving CalculiX berjalan di tab; studi besar lebih lama daripada di app desktop.",
    limit4Strong: "Satu versi di belakang.",
    limit4RestBefore: "Build browser mengikuti",
    limit4Version: "FreeCAD 1.1.3",
    limit4RestAfter:
      ", sementara rilis desktop bergerak lebih cepat. Apa pun yang ditambahkan di antaranya hilang.",
    limit5Strong: "Tidak ada sistem file lokal.",
    limit5Rest:
      "File masuk lewat pemilih dan keluar lewat unduhan. Semuanya hidup di memori tab.",
  },
  compare: {
    eyebrow: "Pertukaran",
    title: "FreeCAD online vs. unduhan desktop",
    colBrowser: "Build browser",
    colDesktop: "FreeCAD desktop",
    rowInstall: "Instalasi",
    rowInstallBrowser: "Tidak ada",
    rowInstallDesktop: "Installer Windows / macOS / Linux",
    rowFirstRun: "Jalankan pertama",
    rowFirstRunBrowser: "~115 MB unduhan di tab",
    rowFirstRunDesktop: "Instal penuh, lalu instan",
    rowVersion: "Versi",
    rowVersionBrowser: "1.1.3 (WebAssembly)",
    rowVersionDesktop: "Rilis desktop terbaru",
    rowMulti: "Solving multi-thread",
    rowMultiBrowser: "Tidak (CalculiX single-threaded)",
    rowMultiDesktop: "Ya",
    rowOffline: "Bekerja offline",
    rowOfflineBrowser: "Hanya setelah engine di-cache",
    rowOfflineDesktop: "Selalu",
    rowPlugins: "Plugin / makro",
    rowPluginsBrowser: "Manajer add-on di tab",
    rowPluginsDesktop: "Penuh",
    rowGpu: "GPU / mouse 3D",
    rowGpuBrowser: "Terbatas",
    rowGpuDesktop: "Penuh",
    ruleStrong: "Aturan praktis:",
    ruleBefore:
      "untuk FEM, assembly besar, atau kerja produksi, instal",
    ruleDesktopLink: "build desktop",
    ruleAfter:
      ". Untuk melihat model, menyesuaikan sketch, atau mencoba FreeCAD di mesin terkunci, build browser sudah cukup.",
    ruleFcstd: "FCStd",
    ruleEither: "bisa dibuka di keduanya.",
  },
  faq: {
    eyebrow: "Pertanyaan",
    title: "FAQ",
    q1: "Apakah ada versi resmi FreeCAD online?",
    a1: "Tidak. Proyek FreeCAD hanya menerbitkan build desktop untuk Windows, macOS, dan Linux. Setiap “FreeCAD online” yang Anda temukan adalah build WebAssembly komunitas dari kode sumber FreeCAD atau sesi desktop jarak jauh.",
    q2: "Apakah FreeCAD online gratis?",
    a2: "Ya. FreeCAD adalah open source di bawah LGPL-2.1-or-later, dan build browser berjalan lokal di tab Anda. Tanpa akun, tanpa langganan, tanpa watermark ekspor.",
    q3: "Apakah saya perlu menginstal atau mendaftar?",
    a3: "Tidak. Buka editor dan tunggu engine dimuat. Tidak ada yang diinstal dan tidak ada plugin untuk disetujui.",
    q4: "Browser mana yang berfungsi?",
    a4: "Chrome 137+ dan Edge 137+ di desktop. Firefox dan Safari kekurangan fitur WebAssembly yang dibutuhkan; browser seluler tidak didukung.",
    q5: "Mengapa pemuatan pertama begitu lambat?",
    a5: "Seluruh kernel CAD dan interpreter Python harus diunduh — sekitar 115 MB. Setelah kunjungan pertama, engine di-cache dan start-up jauh lebih cepat.",
    q6: "Di mana file saya disimpan?",
    a6: "Di tab. Tidak ada yang diunggah: Anda mengimpor file, mengeditnya, dan mengunduh hasilnya sebagai FCStd. Jika Anda menutup tab tanpa mengunduh, pekerjaan hilang — ekspor sebelum pergi.",
    q7: "Apakah bisa membuka file STEP?",
    a7: "Ya. STEP dan format pertukaran lainnya diimpor ke build browser, dan proyek FCStd terbuka dengan pohon riwayat lengkap.",
    q8: "Bisakah digunakan offline?",
    a8: "Setelah engine di-cache, reload biasanya berfungsi tanpa koneksi. Jangan andalkan untuk kerja lapangan — app desktop adalah opsi offline yang andal.",
    q9: "Apakah ini berafiliasi dengan proyek FreeCAD?",
    a9: "Tidak. FreeCAD dikembangkan oleh komunitas FreeCAD; situs ini dan build yang diluncurkannya independen dan tidak didukung proyek. Laporkan bug ke pelacak isu build, bukan ke upstream FreeCAD.",
  },
  footer: {
    tagline:
      "Build WebAssembly komunitas · tidak berafiliasi dengan proyek FreeCAD",
    licenses: "Lisensi",
    source: "Sumber",
    editor: "Editor",
  },
  schema: {
    softwareDescription:
      "Jalankan aplikasi FreeCAD asli di browser via WebAssembly. Tidak ada versi online resmi; ini adalah build komunitas. Tidak ada yang diinstal; file tetap di mesin Anda.",
  },
} as const;
