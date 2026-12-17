"use client";

import { useScopedI18n } from "~/locales";

export function SiteFooter() {
  const t = useScopedI18n("footer");
  const brand = useScopedI18n("brand");

  return (
    <footer className="mt-[clamp(3.5rem,7vw,5rem)] border-t border-[var(--color-line)] bg-[var(--color-panel)] py-9 pb-11">
      <div className="mx-auto flex w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))] flex-wrap items-start justify-between gap-4 gap-x-8 text-[0.88rem] text-[var(--color-muted)]">
        <div>
          <div className="mb-1.5 font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--color-fg)]">
            {brand("name")} {brand("online")}
          </div>
          <div>{t("tagline")}</div>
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
            {t("licenses")}
          </a>
          <a
            href="https://github.com/Virtastic/freecad-web"
            rel="noopener"
            target="_blank"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            {t("source")}
          </a>
          <a
            href="/app"
            className="text-[var(--color-muted)] underline hover:text-[var(--color-fg)]"
          >
            {t("editor")}
          </a>
        </div>
      </div>
    </footer>
  );
}
