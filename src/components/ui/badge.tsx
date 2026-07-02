import { cn } from "@/lib/utils";
import type { BadgeProps } from "@/types";

/* ════════════════════════════════════════════════════════════════
   BADGE COMPONENT — Visual Identity System
   
   Badges communicate status and category.
   They should be subtle, readable, and consistent.
   
   Variants: Success, Warning, Danger, Info, Neutral
   Sizes: xs, sm, md, lg
   ════════════════════════════════════════════════════════════════ */

const variantClasses = {
  success: "bg-success-500/15 text-success-400 border border-success-500/20",
  warning: "bg-warning-500/15 text-warning-400 border border-warning-500/20",
  danger: "bg-danger-500/15 text-danger-400 border border-danger-500/20",
  info: "bg-info-500/15 text-info-400 border border-info-500/20",
  neutral: "bg-surface-200 text-surface-800 border border-surface-300/50",
};

const sizeClasses = {
  xs: "px-1.5 py-0.5 text-caption-xs",
  sm: "px-2 py-0.5 text-caption-sm",
  md: "px-2.5 py-1 text-caption-md",
  lg: "px-3 py-1 text-caption-lg",
  xl: "px-4 py-1.5 text-caption-xl",
};

const dotColors = {
  success: "bg-success-400",
  warning: "bg-warning-400",
  danger: "bg-danger-400",
  info: "bg-info-400",
  neutral: "bg-surface-600",
};

export function Badge({
  className,
  children,
  variant = "neutral",
  size = "sm",
  dot = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full",
        "transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full shrink-0",
            "animate-pulse-subtle",
            dotColors[variant]
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
