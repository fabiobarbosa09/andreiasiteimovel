import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "default" | "warm" | "dark";
};

export function GlassPanel({
  className,
  tone = "default",
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "glass-panel border-gradient",
        tone === "warm" && "glass-panel--warm",
        tone === "dark" && "glass-panel--dark",
        className,
      )}
      {...props}
    />
  );
}
