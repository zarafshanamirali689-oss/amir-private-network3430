"use client";

import { cn } from "@/lib/utils";

/* ════════════════════════════════════════════════════════════════
   SKELETON — Premium Loading States
   
   Use premium skeleton loaders.
   No generic spinners.
   ════════════════════════════════════════════════════════════════ */

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-surface-200/60 rounded-xl",
        "relative overflow-hidden",
        "after:absolute after:inset-0",
        "after:-translate-x-full",
        "after:animate-shimmer",
        "after:bg-gradient-to-r",
        "after:from-transparent",
        "after:via-surface-300/40",
        "after:to-transparent",
        className
      )}
    />
  );
}
