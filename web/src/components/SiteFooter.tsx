export function SiteFooter() {
  return (
    <footer className="mt-[clamp(3.5rem,7vw,5rem)] border-t border-[var(--color-line)] bg-[var(--color-panel)] py-9 pb-11">
      <div className="mx-auto flex w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))] flex-wrap items-start justify-between gap-4 gap-x-8 text-[0.88rem] text-[var(--color-muted)]">
        <div>
          <div className="mb-1.5 font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--color-fg)]">
            FreeCAD online
          </div>
          <div>
            Community WebAssembly build · not affiliated with the FreeCAD
            project
          </div>
        </div>
        <div className="flex flex-wrap gap-x-[1.15rem] gap-y-2.5">
          <a
            href="mailto:support@freecad.online"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            support@freecad.online
          </a>
          <a
            href="/legal.html"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            Licenses
          </a>
          <a
            href="https://github.com/Virtastic/freecad-web"
            rel="noopener"
            target="_blank"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            Source
          </a>
          <a
            href="/app"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            Editor
          </a>
        </div>
      </div>
    </footer>
  );
}
