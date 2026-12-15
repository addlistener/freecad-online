"use client";

import type { HTMLAttributes } from "react";
import { cn } from "~/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode;
};

/** Aceternity-style drifting mesh gradient (pink → magenta → orange-red). */
export function BackgroundGradientAnimation({
  className,
  children,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={cn(
        "relative isolate overflow-hidden bg-[linear-gradient(40deg,var(--color-pink),var(--color-pink-deep),var(--color-accent))]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28] mix-blend-multiply [background-image:radial-gradient(circle,rgba(0,0,0,0.55)_1px,transparent_1.2px)] [background-size:6px_6px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden blur-2xl motion-reduce:hidden"
        aria-hidden
      >
        <div className="absolute top-[calc(50%-40%)] left-[calc(50%-40%)] h-[80%] w-[80%] origin-center rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.55)_0%,transparent_55%)] opacity-60 animate-[moveVertical_30s_ease_infinite]" />
        <div className="absolute top-[calc(50%-35%)] left-[calc(50%-35%)] h-[70%] w-[70%] origin-[calc(50%-400px)] rounded-full bg-[radial-gradient(circle_at_center,#ff9af8_0%,transparent_55%)] opacity-70 animate-[moveInCircle_20s_reverse_infinite]" />
        <div className="absolute top-[calc(50%-40%)] left-[calc(50%-40%)] h-[80%] w-[80%] origin-[calc(50%+400px)] rounded-full bg-[radial-gradient(circle_at_center,#ff6bfc_0%,transparent_55%)] opacity-80 animate-[moveInCircle_40s_linear_infinite]" />
        <div className="absolute top-[calc(50%-50%)] left-[calc(50%-50%)] h-full w-full origin-center rounded-full bg-[radial-gradient(circle_at_center,#ea2804_0%,transparent_55%)] opacity-70 animate-[moveHorizontal_40s_ease_infinite]" />
        <div className="absolute top-[calc(50%-40%)] left-[calc(50%-40%)] h-[80%] w-[80%] origin-[calc(50%-800px)_calc(50%+800px)] rounded-full bg-[radial-gradient(circle_at_center,#ffb0a0_0%,transparent_55%)] opacity-60 animate-[moveInCircle_20s_ease_infinite]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
