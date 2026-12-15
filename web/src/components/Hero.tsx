"use client";

import { BackgroundGradientAnimation } from "~/components/BackgroundGradientAnimation";

type Props = {
  prefetchLabel?: string;
  prefetchStatus?: string;
  onWarmEngine?: () => void;
};

export function Hero({ prefetchLabel, prefetchStatus, onWarmEngine }: Props) {
  return (
    <BackgroundGradientAnimation
      data-hero
      className="px-0 pb-11 pt-[6.25rem] text-[var(--color-fg)] md:pb-20 md:pt-[clamp(5.5rem,10vw,7rem)]"
    >
      <section
        aria-label="FreeCAD online"
        className="relative mx-auto w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))]"
      >
        <div className="mb-7 max-w-[38rem] md:mb-11">
          <h1 className="mb-3.5 animate-[rise_0.85s_cubic-bezier(0.22,1,0.36,1)_0.08s_forwards] font-[family-name:var(--font-display)] text-[clamp(2.35rem,10.5vw,3rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--color-fg)] opacity-0 motion-reduce:opacity-100 motion-reduce:transform-none md:text-[clamp(2.75rem,8vw,4.75rem)]">
            FreeCAD online.
          </h1>
          <p className="mb-6 max-w-[34rem] animate-[rise_0.85s_cubic-bezier(0.22,1,0.36,1)_0.2s_forwards] text-[1.02rem] leading-[1.45] text-[var(--color-muted)] opacity-0 motion-reduce:opacity-100 motion-reduce:transform-none md:text-[clamp(1.05rem,2.2vw,1.25rem)]">
            Run the real FreeCAD in your browser. No install, no account — same
            OpenCASCADE kernel, same workbenches, same Python.
          </p>
          <div className="flex animate-[rise_0.85s_cubic-bezier(0.22,1,0.36,1)_0.32s_forwards] flex-col items-stretch gap-3 opacity-0 motion-reduce:opacity-100 motion-reduce:transform-none md:flex-row md:flex-wrap md:items-center md:gap-x-5 md:gap-y-3.5">
            <a
              href="/app"
              className="inline-flex items-center justify-center gap-2 border border-black bg-black px-[1.15rem] py-3.5 text-base font-medium text-white no-underline transition-colors hover:bg-black/60 md:justify-start"
              onClick={onWarmEngine}
              onPointerEnter={onWarmEngine}
              onFocus={onWarmEngine}
            >
              Launch FreeCAD in your browser
              <span aria-hidden>→</span>
            </a>
            <p className="m-0 text-center text-[0.88rem] text-[var(--color-muted)] md:text-left">
              Desktop Chrome or Edge 137+ · LGPL-2.1+ · free
            </p>
          </div>
          <p
            className="mt-3.5 min-h-5 animate-[fade_0.6s_ease_0.9s_forwards] font-[family-name:var(--font-mono)] text-[0.78rem] tracking-[0.01em] text-[var(--color-muted)] opacity-0 motion-reduce:opacity-100 data-[status=downloading]:text-[#8a6a00] data-[status=error]:text-[#b42318] data-[status=ready]:text-[#067647]"
            data-status={prefetchStatus || "idle"}
            aria-live="polite"
          >
            {prefetchLabel || ""}
          </p>
        </div>

        <div className="animate-[rise_0.95s_cubic-bezier(0.22,1,0.36,1)_0.42s_forwards] overflow-hidden border border-black/20 bg-[#111] opacity-0 shadow-[0_24px_60px_rgba(0,0,0,0.22)] motion-reduce:opacity-100 motion-reduce:transform-none">
          <div
            className="flex items-center gap-3 border-b border-[#2a2a2a] bg-[#1a1a1a] px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-[0.68rem] text-[#bdbdbd] md:text-xs"
            aria-hidden
          >
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="truncate">
              freecad.online / app — WebAssembly build 1.1.3
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-screenshot.png"
            alt="FreeCAD running in a browser tab"
            width={2920}
            height={1800}
            className="block aspect-[16/10] h-auto w-full object-cover object-top"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </section>
    </BackgroundGradientAnimation>
  );
}
