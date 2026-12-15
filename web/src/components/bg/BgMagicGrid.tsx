"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "~/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

/**
 * Magic UI–inspired animated grid / wash, gray palette.
 */
export function BgMagicGrid({ className, children, ...props }: Props) {
  return (
    <div
      {...props}
      className={cn(
        "relative isolate overflow-hidden bg-[linear-gradient(135deg,#f5f5f6_0%,#e8e8ec_40%,#d8d8de_75%,#c8c8d0_100%)]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4] motion-reduce:animate-none [background-image:linear-gradient(rgba(0,0,0,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.12)_1px,transparent_1px)] [background-size:48px_48px] animate-[gridDrift_18s_linear_infinite]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -inset-[20%] opacity-70 blur-3xl motion-reduce:hidden"
        aria-hidden
      >
        <div className="absolute top-[10%] left-[-10%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85),transparent_60%)] animate-[moveInCircle_28s_ease_infinite]" />
        <div className="absolute right-[-5%] bottom-[5%] h-[50%] w-[50%] rounded-full bg-[radial-gradient(circle,rgba(150,150,160,0.45),transparent_60%)] animate-[moveHorizontal_32s_ease_infinite]" />
        <div className="absolute top-[40%] left-[30%] h-[40%] w-[40%] rounded-full bg-[radial-gradient(circle,rgba(210,210,218,0.55),transparent_60%)] animate-[moveVertical_26s_ease_infinite]" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.45),transparent)]"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
