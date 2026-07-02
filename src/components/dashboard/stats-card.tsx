"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

/* ════════════════════════════════════════════════════════════════
   STATS CARD — Dashboard Metric Display
   
   Cards must NOT look like admin widgets.
   Think product analytics. Soft glass. Elegant shadows.
   ════════════════════════════════════════════════════════════════ */

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    trend: "up" | "down" | "neutral";
  };
  icon?: React.ReactNode;
  description?: string;
  className?: string;
}

export function StatsCard({
  title,
  value,
  change,
  icon,
  description,
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        // Base
        "relative overflow-hidden",
        "bg-surface-100/80 backdrop-blur-sm",
        "border border-surface-300/40",
        "rounded-2xl",
        "p-6",
        // Shadow
        "shadow-sm",
        // Interactive
        "group",
        "transition-all duration-300 ease-premium",
        "hover:border-surface-400/50",
        "hover:shadow-md",
        "hover:-translate-y-0.5",
        className
      )}
    >
      {/* ── Background Glow ──────────────────────────────────── */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl -z-10 group-hover:bg-brand-500/10 transition-colors duration-500" />

      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Icon */}
          {icon && (
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 group-hover:bg-brand-500/15 transition-colors duration-300">
              {icon}
            </div>
          )}
          {/* Title */}
          <span className="text-body-sm text-surface-700 font-medium">
            {title}
          </span>
        </div>
      </div>

      {/* ── Value ────────────────────────────────────────────── */}
      <div className="flex items-end gap-3">
        <span className="text-metric-2xl text-surface-950 tracking-tight">
          {value}
        </span>

        {/* Change indicator */}
        {change && (
          <div
            className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-lg",
              "text-caption-sm font-medium",
              "mb-1",
              change.trend === "up" && "bg-success-500/10 text-success-400",
              change.trend === "down" && "bg-danger-500/10 text-danger-400",
              change.trend === "neutral" && "bg-surface-300/50 text-surface-600"
            )}
          >
            {change.trend === "up" && (
              <TrendingUp className="w-3 h-3" />
            )}
            {change.trend === "down" && (
              <TrendingDown className="w-3 h-3" />
            )}
            {change.value > 0 ? "+" : ""}{change.value}%
          </div>
        )}
      </div>

      {/* ── Description ──────────────────────────────────────── */}
      {description && (
        <p className="text-caption-md text-surface-600 mt-2">
          {description}
        </p>
      )}
    </div>
  );
}
