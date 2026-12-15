## 结论

这个词**值得做，而且现在做正合适**：第一页没有一页是专门为 “freecad online” 写的，最弱的占位者是一个 DR 9 的小站，页面体验在组内排名最低；而这个词在美国月均搜索 2,900、最新一个月 3,600。下面是可直接使用的整页文案。

## 依据

- **难度**：哥飞版 KD **13.4/100（极易）**；进前十约需 **10–20 个引用域**（中值 15，按 DR 折算到 DR 14 量级）。
- **搜索量**：美国口径月均 **2,900**，最新一月 **3,600**，近三月比前三月 **+15%**，趋势平稳、无季节性塌陷；广告顶部出价 **$0.81–3.48**，竞争度评级低（19/100）。
- **第一页的构成**：facebook、reddit、youtube（占 3 席）、download.cnet、tapatalk、en.namu.wiki 全是平台和大站以非专门页面顺路占位，**标题里连 “online” 都没有**；按 3 个席位属于同一个站点扣除，实际可争 **7 个位置**。最弱占位是第 1 名 tutorials.mediaket.net（DR 9，人均 1.4 页 / 停留 57 秒 / 跳出 76%，组内垫底）。
- **已经有人在抢，但没抢到**：thecadhub.com 有一页 H1 精确叫“FreeCAD Online: Free Browser-Based 3D CAD Editor”，但在 **2026-12-14 那次快照的前十里没有它**——说明光把词写进标题不够，得把“到底有没有官方网页版”这一问回答透。
- **这个需求有一个硬事实**：FreeCAD 官方下载页只有 Windows、macOS、Linux（最新 **26.3，2026-12-03** 发布），**官方没有网页版**。真正能“在浏览器里跑”的是社区项目 Virtastic/freecad-web（FreeCAD **1.1.3** 编译成 WebAssembly，本地在你的标签页里执行，需 **Chrome / Edge 137+**，首次加载约 **115 MB**，Firefox / Safari 不支持）。文案必须围绕这个事实来立论。

---

# 页面文案（英文，可直接复制）

> 建议 URL：`/freecad-online/`　｜　Title：`FreeCAD Online: Run FreeCAD in a Browser (No Install, 2026)`　｜　Meta：`FreeCAD has no official online version. Here is how to run the real FreeCAD in your browser — what works, what breaks, and when the desktop app is still the better choice.`
> `{{LAUNCH_URL}}` 换成你实际接的浏览器版入口；`{{FAQ_SCHEMA}}` 那节照 FAQ 原文做 FAQPage 结构化数据。

---

# FreeCAD Online: Run FreeCAD in Your Browser (No Install)

FreeCAD does not have an official online version — but you *can* run the real application in a browser tab, without installing anything. This page answers the question properly: what actually exists in 2026, which browsers it runs in, what it can and cannot do, and when you should stop fighting the browser and download the desktop app instead.

**[Launch FreeCAD in your browser →]({{LAUNCH_URL}})**

Runs locally in your tab · No account required · Free and open source (LGPL-2.1+)

## The short answer

- **Official FreeCAD is desktop only.** The FreeCAD project ships builds for Windows, macOS and Linux. The current release is **FreeCAD 26.3**, published **December 3, 2026**. There is no browser download on freecad.org.
- **“FreeCAD online” means one of two things:** a community build compiled from FreeCAD’s own source to WebAssembly that executes locally in your browser, or streaming a desktop session from a remote machine.
- **It is the real program, not a viewer.** Same OpenCASCADE geometry kernel, same workbenches, same embedded Python — the same code you would get from the installer, just compiled to a different target.

## Three ways to use FreeCAD without the installer

| | What it is | Install needed | Speed | Best for |
|---|---|---|---|---|
| **Official desktop build** | FreeCAD 26.3 for Windows / macOS / Linux | Yes (344–731 MB) | Full speed, multi-threaded | Real projects, FEM, large assemblies |
| **Browser build (WebAssembly)** | FreeCAD 1.1.3 compiled to run in a browser tab | No | Usable, slower on big models | Quick edits, opening a file, trying FreeCAD on a locked-down machine |
| **Remote desktop / streaming** | A desktop FreeCAD session streamed to your browser | No (host needed) | Depends on the connection | Team setups with a managed server |

The rest of this page is about the browser build, because that is what almost everyone searching for “FreeCAD online” actually wants.

## How to open FreeCAD in your browser

1. **Open the launcher.** Click the launch button above. Nothing installs, and there is no plugin to approve.
2. **Wait for the first load.** The engine is roughly **115 MB** and downloads only when you start the editor. On a slow connection this takes a minute. On every later visit it loads from browser cache instead of the network.
3. **Start modelling.** Create a new document and pick a workbench (Part Design, Sketcher, Draft), or open an existing **FCStd** project or **STEP** file from your computer.
4. **Save by downloading.** Your work stays in the tab until you export it, so download the **FCStd** file to your disk before you close the tab.

Use a desktop **Chrome or Edge version 137 or newer**. Firefox, Safari and mobile browsers cannot run this build — they lack the WebAssembly feature it depends on, so the launcher refuses to start rather than half-working.

## What works, and what doesn't

**Works:** sketch-and-constrain parametric modelling with the full feature tree, Part and Part Design booleans and fillets, Draft geometry, BIM/Arch objects, the embedded Python console, importing STEP/IGES and meshes, the add-on manager.

**Has limits:**

- **Browser, not OS.** Chrome or Edge 137+ only, desktop only.
- **Memory ceiling of 16 GB** for the whole document — plenty for parts, tight for very large assemblies.
- **FEM is real but single-threaded.** Gmsh meshing and CalculiX solving run in the tab; big studies take noticeably longer than on the desktop app.
- **One version behind.** The browser build tracks **FreeCAD 1.1.3**, while the desktop release is **26.3**. Anything added in between is missing.
- **No local file system.** Files come in through a picker and leave through a download. Everything lives in the tab’s memory.

## FreeCAD online vs. the desktop download

| | Browser build | Desktop FreeCAD 26.3 |
|---|---|---|
| Install | None | Windows 10+ installer 430.9 MB (portable 344.5 MB), macOS 12+ 577.9 MB, Linux AppImage 664.7 MB |
| First run | ~115 MB download in the tab | Full install, then instant |
| Version | 1.1.3 | 26.3 |
| Multi-threaded solving | No (CalculiX single-threaded) | Yes |
| Works offline | Only after the engine is cached | Always |
| Plugins / macros | Add-on manager available, installs into the tab | Full |
| GPU and 3D-mouse support | Limited | Full |

**Rule of thumb:** if you need FEM, huge assemblies, or a stable version for production work, install the desktop build. If you need to look at a model, tweak a sketch, or try FreeCAD on a machine where you cannot install software, the browser build is enough.

## When a browser-native CAD is a better fit

FreeCAD’s strength is parametric history — features you can go back and edit. If your work is simpler, starting from zero in FreeCAD is overkill: for quick printable parts, a lightweight sketch-and-extrude tool gets you to an STL faster; for collaborative product design, a cloud-native CAD with live sharing will beat a ported desktop app on every collaboration feature. Comparison worth making before you commit to learning FreeCAD’s workbench model:

- **Just need to *view* a STEP or FCStd file?** Use our [CAD Viewer]({{CAD_VIEWER_URL}}) instead — no engine download.
- **Scripted, code-first solids?** [OpenSCAD Online]({{OPENSCAD_URL}}) is a lighter fit.
- **2D drawings only?** [LibreCAD Web]({{LIBRECAD_URL}}) does 2D without dragging a full parametric kernel into the tab.

## Prefer the desktop version?

1. Go to the official download page at freecad.org.
2. Pick your platform: **Windows 10+** (64-bit installer 430.9 MB, 344.5 MB portable, 413.8 MB ARM64 portable), **macOS 12+ Monterey** (577.9 MB Apple Silicon, 610.6 MB Intel), or **Linux** (664.7 MB aarch64 / 731.8 MB x86 AppImage).
3. Install and launch. No account, no licence key, no trial limit — FreeCAD is free and open source under LGPL-2.1-or-later, commercially usable.

You can keep both: your **FCStd** files open in either version, so work started in the browser continues on the desktop.

## FAQ

**Is there an official FreeCAD online version?**
No. The FreeCAD project publishes desktop builds for Windows, macOS and Linux only. Every “FreeCAD online” you find is either a community WebAssembly build of FreeCAD’s source or a remote desktop session.

**Is FreeCAD online free?**
Yes. FreeCAD is open source under LGPL-2.1-or-later, and the browser build runs locally in your tab. No account, no subscription, no export watermark.

**Do I need to install or sign up for anything?**
No. Open the page and wait for the engine to load. There is nothing to install and no plugin to approve.

**Which browsers work?**
Desktop Chrome 137+ and Edge 137+. Firefox and Safari are missing the WebAssembly feature the build relies on, and mobile browsers are not supported.

**Why is the first load so slow?**
The whole CAD kernel and Python interpreter have to download — about 115 MB. After the first visit the engine is cached and start-up is much faster.

**Where are my files stored?**
In the tab. Nothing is uploaded: you import a file, edit it, and download the result as FCStd. If you close the tab without downloading, the work is gone — export before you leave.

**Does it open STEP files?**
Yes, STEP and other interchange formats import into the browser build, and FCStd projects open with their full history tree.

**Can I use it offline?**
Once the engine is cached, a reload usually works without a connection. Do not count on it for field work — the desktop app is the reliable offline option.

**Is this affiliated with the FreeCAD project?**
No. FreeCAD itself is developed by the FreeCAD community; this page and the build linked from it are independent and not endorsed by the project. Report bugs to the build’s own issue tracker, not to FreeCAD upstream.

---

# 落地建议

1. **先把第一屏做对**：H1 之后两句话内必须出现“官方没有网页版 + 但能在浏览器里跑真程序”。这是第 1 名（一个讲怎么用 FreeCAD 的教程页）和 thecadhub 都没做到的事，也是这个词最容易被抢的原因。
2. **CTA 要有真实去处**。要么嵌入那个 WebAssembly build（自托管，注意 LGPL 与“非官方”声明不能省），要么链接到它的公开实例。**绝对不要写成“FreeCAD 官方网页版”**——这句会同时招来用户投诉和品牌风险。
3. **标题党但别撒谎**：Title 控制在 60 字符内（上面那版 52），Meta 155 字符内。`FreeCAD`、`online`、`browser`、`no install` 四个词在 H1、首段、H2 里各自然出现一次就够，别堆。
4. **结构化数据**：FAQ 那 9 问原样做成 FAQPage（`{{FAQ_SCHEMA}}`），页面主体类型用 `SoftwareApplication`（`applicationCategory: DesignApplication`、`offers.price: 0`）。
5. **外链按 15 个引用域准备**：这个盘面的门槛是 DR 14 / 10–20 个引用域，目录站和工具站收录型链接就够起步，不需要买高价客座文章。
6. **验收**：上线后 GSC 提交收录，看 `freecad online` 的曝光曲线；它现在第 1 名只有 DR 9 且体验垫底，目标是 3–6 周内进前十、3 个月内进前三（月搜 2,900–3,600 的量，第 1 名和第 10 名的点击差着一个数量级）。同时把 `freecad web`（月均 210）、`freecad browser`（30）作为同一页的长尾承接，不另开页面。
