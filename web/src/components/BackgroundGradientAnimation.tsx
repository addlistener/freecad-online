"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "~/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

/** Soft light-gray drifting field — deliberately not Replicate pink/magenta. */
export function BackgroundGradientAnimation({
  className,
  children,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={cn(
        "relative isolate overflow-hidden bg-[linear-gradient(165deg,#f3f3f4_0%,#e6e6e8_48%,#dcdce0_100%)]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle,rgba(0,0,0,0.22)_0.7px,transparent_1.1px)] [background-size:7px_7px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden blur-3xl motion-reduce:hidden"
        aria-hidden
      >
        <div className="absolute top-[calc(50%-45%)] left-[calc(50%-45%)] h-[90%] w-[90%] origin-center rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.95)_0%,transparent_58%)] opacity-80 animate-[moveVertical_30s_ease_infinite]" />
        <div className="absolute top-[calc(50%-35%)] left-[calc(50%-40%)] h-[70%] w-[70%] origin-[calc(50%-400px)] rounded-full bg-[radial-gradient(circle_at_center,#c8c8ce_0%,transparent_55%)] opacity-55 animate-[moveInCircle_20s_reverse_infinite]" />
        <div className="absolute top-[calc(50%-40%)] left-[calc(50%-30%)] h-[80%] w-[80%] origin-[calc(50%+400px)] rounded-full bg-[radial-gradient(circle_at_center,#bdbdc4_0%,transparent_55%)] opacity-45 animate-[moveInCircle_40s_linear_infinite]" />
        <div className="absolute top-[calc(50%-50%)] left-[calc(50%-50%)] h-full w-full origin-center rounded-full bg-[radial-gradient(circle_at_center,#a8a8b0_0%,transparent_55%)] opacity-35 animate-[moveHorizontal_40s_ease_infinite]" />
        <div className="absolute top-[calc(50%-40%)] left-[calc(50%-40%)] h-[80%] w-[80%] origin-[calc(50%-800px)_calc(50%+800px)] rounded-full bg-[radial-gradient(circle_at_center,#ececef_0%,transparent_55%)] opacity-70 animate-[moveInCircle_20s_ease_infinite]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
