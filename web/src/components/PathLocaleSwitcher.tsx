"use client";

import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import {
  allLocaleStrList,
  buildLocalizedPath,
  localeDisplayNames,
  stripPathLocale,
  useCurrentLocale,
  useScopedI18n,
} from "~/locales";
import { cn } from "~/lib/utils";

type Props = {
  className?: string;
  ink?: boolean;
};

export function PathLocaleSwitcher({ className, ink }: Props) {
  const locale = useCurrentLocale();
  const router = useRouter();
  const t = useScopedI18n("locale");
  const pathWithoutLocale = stripPathLocale(router.asPath);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeComplete", close);
    return () => {
      router.events.off("routeChangeComplete", close);
    };
  }, [router.events]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1 border px-2.5 py-1.5 text-[0.85rem] font-medium transition-colors",
          ink
            ? "border-[var(--color-fg)] text-[var(--color-fg)] hover:bg-black/5"
            : "border-[var(--color-fg)]/40 text-[var(--color-fg)] hover:border-[var(--color-fg)]",
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t("choose")}
        onClick={() => setOpen((v) => !v)}
      >
        {t("switch", { name: localeDisplayNames[locale] })}
        <span aria-hidden className="text-[0.7rem] opacity-60">
          ▾
        </span>
      </button>
      {open ? (
        <ul
          role="listbox"
          className="absolute end-0 top-[calc(100%+0.35rem)] z-50 max-h-[min(20rem,70vh)] w-[min(14rem,calc(100vw-2rem))] list-none overflow-y-auto border border-[var(--color-line)] bg-white p-1 shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
        >
          {allLocaleStrList.map((item) => {
            const href = buildLocalizedPath(item, pathWithoutLocale);
            const isActive = item === locale;
            return (
              <li key={item} role="option" aria-selected={isActive}>
                <a
                  href={href}
                  className={cn(
                    "block px-3 py-2 text-[0.9rem] no-underline transition-colors",
                    isActive
                      ? "bg-black text-white"
                      : "text-[var(--color-fg)] hover:bg-black/5",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {localeDisplayNames[item]}
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
