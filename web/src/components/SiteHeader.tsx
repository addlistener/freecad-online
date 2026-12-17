"use client";

import { useEffect, useState } from "react";
import { PathLocaleSwitcher } from "~/components/PathLocaleSwitcher";
import {
  buildLocalizedPath,
  useCurrentLocale,
  useScopedI18n,
} from "~/locales";
import { cn } from "~/lib/utils";

type Props = {
  onWarmEngine?: () => void;
};

export function SiteHeader({ onWarmEngine }: Props) {
  const t = useScopedI18n("nav");
  const brand = useScopedI18n("brand");
  const locale = useCurrentLocale();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  const NAV = [
    { href: "#how", label: t("how") },
    { href: "#limits", label: t("limits") },
    { href: "#compare", label: t("compare") },
    { href: "#faq", label: t("faq") },
  ] as const;

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const sync = () => {
      if (!hero) {
        setSolid(window.scrollY > 80);
        return;
      }
      // Solid only after scrolling past ~35% of the hero — not when the
      // sentinel is merely below the fold on first paint.
      setSolid(window.scrollY > Math.max(24, hero.offsetHeight * 0.35));
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const ink = solid || open;
  const homeHref = buildLocalizedPath(locale, "/");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background,border-color,backdrop-filter]",
        // Mobile always solid white (Replicate-style)
        "max-md:border-[var(--color-line)] max-md:bg-white",
        ink
          ? "border-[var(--color-line)] bg-white/92 backdrop-blur-[10px]"
          : "border-transparent bg-transparent md:bg-transparent",
      )}
    >
      <nav
        className="mx-auto flex min-h-16 w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))] items-center gap-4"
        aria-label={t("ariaPrimary")}
      >
        <a
          href={homeHref}
          className="inline-flex shrink-0 items-center gap-2 font-[family-name:var(--font-display)] text-[1.15rem] font-bold tracking-[-0.03em] text-[var(--color-fg)] no-underline transition-colors"
        >
          <svg
            className="block size-[1.35rem] shrink-0"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="7.04" y="4.8" width="2.987" height="22.4" />
            <rect x="7.04" y="4.8" width="17.92" height="2.688" />
            <rect x="11.52" y="9.131" width="13.44" height="2.688" />
            <rect x="7.04" y="13.461" width="15.68" height="2.688" />
            <rect x="11.52" y="17.792" width="7.467" height="2.688" />
            <rect x="11.52" y="17.792" width="2.987" height="9.408" />
          </svg>
          <span className="inline-flex items-baseline gap-1.5">
            {brand("name")}{" "}
            <span className="font-medium text-[var(--color-muted)]">
              {brand("online")}
            </span>
          </span>
        </a>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <PathLocaleSwitcher ink />
          <button
            type="button"
            className="inline-flex items-center border border-[var(--color-fg)] px-2.5 py-1.5 text-[0.9rem] font-medium text-[var(--color-fg)]"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t("close") : t("menu")}
          </button>
        </div>

        <ul
          id="nav-links"
          className={cn(
            "ml-auto list-none items-center gap-x-[1.35rem] p-0",
            open
              ? "absolute inset-x-0 top-full flex flex-col gap-0 border-b border-[var(--color-line)] bg-white px-[clamp(1.15rem,3.5vw,2rem)] py-3 shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
              : "hidden md:flex",
          )}
        >
          {NAV.map((item) => (
            <li
              key={item.href}
              className={cn(open && "w-full border-t border-[var(--color-line)]")}
            >
              <a
                href={item.href}
                className={cn(
                  "block text-[0.95rem] font-medium text-[var(--color-fg)] no-underline transition-colors hover:text-[var(--color-accent)] md:inline",
                  open && "py-3.5",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li
            className={cn(
              "hidden md:list-item",
              open && "hidden",
            )}
          >
            <PathLocaleSwitcher ink={ink} />
          </li>
          <li className={cn(open && "w-full border-t border-[var(--color-line)]")}>
            <a
              href="/app"
              className={cn(
                "inline-flex items-center gap-1.5 border border-black bg-black px-3.5 py-2 text-[0.92rem] font-medium text-white no-underline transition-colors hover:bg-black/60",
                open && "mt-1.5 mb-1 w-full justify-center",
              )}
              onClick={() => {
                setOpen(false);
                onWarmEngine?.();
              }}
              onPointerEnter={onWarmEngine}
              onFocus={onWarmEngine}
            >
              {t("launch")}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
