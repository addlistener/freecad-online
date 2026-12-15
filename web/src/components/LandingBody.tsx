const FAQ = [
  {
    q: "Is there an official FreeCAD online version?",
    a: "No. The FreeCAD project publishes desktop builds for Windows, macOS and Linux only. Every “FreeCAD online” you find is either a community WebAssembly build of FreeCAD’s source or a remote desktop session.",
  },
  {
    q: "Is FreeCAD online free?",
    a: "Yes. FreeCAD is open source under LGPL-2.1-or-later, and the browser build runs locally in your tab. No account, no subscription, no export watermark.",
  },
  {
    q: "Do I need to install or sign up for anything?",
    a: "No. Open the editor and wait for the engine to load. There is nothing to install and no plugin to approve.",
  },
  {
    q: "Which browsers work?",
    a: "Desktop Chrome 137+ and Edge 137+. Firefox and Safari are missing the WebAssembly feature the build relies on, and mobile browsers are not supported.",
  },
  {
    q: "Why is the first load so slow?",
    a: "The whole CAD kernel and Python interpreter have to download — about 115 MB. After the first visit the engine is cached and start-up is much faster.",
  },
  {
    q: "Where are my files stored?",
    a: "In the tab. Nothing is uploaded: you import a file, edit it, and download the result as FCStd. If you close the tab without downloading, the work is gone — export before you leave.",
  },
  {
    q: "Does it open STEP files?",
    a: "Yes. STEP and other interchange formats import into the browser build, and FCStd projects open with their full history tree.",
  },
  {
    q: "Can I use it offline?",
    a: "Once the engine is cached, a reload usually works without a connection. Do not count on it for field work — the desktop app is the reliable offline option.",
  },
  {
    q: "Is this affiliated with the FreeCAD project?",
    a: "No. FreeCAD itself is developed by the FreeCAD community; this site and the build it launches are independent and not endorsed by the project. Report bugs to the build’s own issue tracker, not to FreeCAD upstream.",
  },
] as const;

export function LandingBody() {
  return (
    <div className="mx-auto w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))]">
      <section className="pt-[clamp(3rem,6vw,4.5rem)]" id="short-answer">
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          The short answer
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)]">
          Official FreeCAD is desktop only. This is the browser build.
        </h2>
        <ul className="mb-4 max-w-[42rem] list-disc pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              No official online version.
            </strong>{" "}
            The FreeCAD project ships builds for Windows, macOS and Linux. There
            is no browser download on freecad.org.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              “FreeCAD online” here means a community WebAssembly build
            </strong>{" "}
            of FreeCAD’s own source that runs locally in your tab — not a remote
            desktop stream, and not a lightweight viewer.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              It is the real program.
            </strong>{" "}
            Same geometry kernel, same workbenches, same embedded Python — the
            same code you would get from the installer, compiled to a different
            target.
          </li>
        </ul>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="how"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          Get started
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          How to open FreeCAD in your browser
        </h2>
        <ol className="mb-4 max-w-[42rem] list-decimal pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Open the editor.
            </strong>{" "}
            Use the launch button above. Nothing installs, and there is no
            plugin to approve.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Wait for the first load.
            </strong>{" "}
            The engine is roughly <strong className="text-[var(--color-fg)]">115&nbsp;MB</strong>{" "}
            and downloads when you start. Later visits load from local cache
            instead of the network.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Start modelling.
            </strong>{" "}
            Create a new document and pick a workbench (Part Design, Sketcher,
            Draft), or open an existing{" "}
            <strong className="text-[var(--color-fg)]">FCStd</strong> project or{" "}
            <strong className="text-[var(--color-fg)]">STEP</strong> file.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Save by downloading.
            </strong>{" "}
            Work stays in the tab until you export it — download the{" "}
            <strong className="text-[var(--color-fg)]">FCStd</strong> before you
            close the tab.
          </li>
        </ol>
        <p className="mb-0 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
          Use desktop{" "}
          <strong className="text-[var(--color-fg)]">Chrome or Edge 137+</strong>
          . Firefox, Safari and mobile browsers cannot run this build — they
          lack the WebAssembly feature it depends on, so the launcher refuses to
          start rather than half-working.
        </p>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="limits"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          Capabilities
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          What works, and what doesn’t
        </h2>
        <h3 className="mt-6 mb-2.5 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--color-accent)]">
          Works
        </h3>
        <p className="mb-4 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
          Sketch-and-constrain parametric modelling with the full feature tree,
          Part and Part Design booleans and fillets, Draft geometry, BIM/Arch
          objects, the embedded Python console, importing STEP/IGES and meshes,
          the add-on manager.
        </p>
        <h3 className="mt-6 mb-2.5 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--color-accent)]">
          Has limits
        </h3>
        <ul className="mb-0 max-w-[42rem] list-disc pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Browser, not OS.
            </strong>{" "}
            Chrome or Edge 137+ only, desktop only.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              Memory ceiling of 16&nbsp;GB
            </strong>{" "}
            for the whole document — plenty for parts, tight for very large
            assemblies.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              FEM is real but single-threaded.
            </strong>{" "}
            Gmsh meshing and CalculiX solving run in the tab; big studies take
            longer than on the desktop app.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              One version behind.
            </strong>{" "}
            The browser build tracks{" "}
            <strong className="text-[var(--color-fg)]">FreeCAD 1.1.3</strong>,
            while the desktop release moves faster. Anything added in between is
            missing.
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              No local file system.
            </strong>{" "}
            Files come in through a picker and leave through a download.
            Everything lives in the tab’s memory.
          </li>
        </ul>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="compare"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          Trade-offs
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          FreeCAD online vs. the desktop download
        </h2>
        <div className="my-3 w-full overflow-x-auto border border-[var(--color-line)] [-webkit-overflow-scrolling:touch]">
          <table className="w-full min-w-[32rem] border-collapse text-[0.95rem]">
            <thead>
              <tr>
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase" />
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase">
                  Browser build
                </th>
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase">
                  Desktop FreeCAD
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Install", "None", "Windows / macOS / Linux installer"],
                ["First run", "~115 MB download in the tab", "Full install, then instant"],
                ["Version", "1.1.3 (WebAssembly)", "Latest desktop release"],
                ["Multi-threaded solving", "No (CalculiX single-threaded)", "Yes"],
                ["Works offline", "Only after the engine is cached", "Always"],
                ["Plugins / macros", "Add-on manager in the tab", "Full"],
                ["GPU / 3D mouse", "Limited", "Full"],
              ].map((row, i) => (
                <tr key={row[0]} className={i % 2 === 1 ? "bg-[#fafafa]" : undefined}>
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 whitespace-nowrap font-semibold text-[var(--color-fg)] last:border-b-0">
                    {row[0]}
                  </td>
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-[var(--color-muted)] align-top">
                    {row[1]}
                  </td>
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-[var(--color-muted)] align-top">
                    {row[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1 max-w-[42rem] border-l-[3px] border-[var(--color-accent)] bg-[var(--color-panel)] px-4 py-4 text-[0.98rem] text-[var(--color-muted)]">
          <strong className="text-[var(--color-fg)]">Rule of thumb:</strong> for
          FEM, huge assemblies, or production work, install the{" "}
          <a
            href="https://www.freecad.org/"
            rel="noopener"
            target="_blank"
          >
            desktop build
          </a>
          . To look at a model, tweak a sketch, or try FreeCAD on a locked-down
          machine, the browser build is enough.{" "}
          <strong className="text-[var(--color-fg)]">FCStd</strong> files open
          in either.
        </p>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="faq"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          Questions
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          FAQ
        </h2>
        <div>
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="group border-t border-[var(--color-line)] py-4 last:border-b"
            >
              <summary className="cursor-pointer list-none font-[family-name:var(--font-display)] text-[1.05rem] font-semibold tracking-[-0.02em] text-[var(--color-fg)] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="float-right font-[family-name:var(--font-body)] font-medium text-[var(--color-accent)] group-open:hidden">
                  +
                </span>
                <span className="float-right hidden font-[family-name:var(--font-body)] font-medium text-[var(--color-accent)] group-open:inline">
                  –
                </span>
              </summary>
              <p className="mt-2.5 mb-0 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
