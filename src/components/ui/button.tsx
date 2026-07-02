import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { ButtonProps } from "@/types";

/* ════════════════════════════════════════════════════════════════
   BUTTON COMPONENT — Visual Identity System
   
   States: Default → Hover → Active → Focus → Disabled → Loading
   Variants: Primary, Secondary, Ghost, Danger
   Sizes: xs, sm, md, lg, xl
   ════════════════════════════════════════════════════════════════ */

const sizeClasses = {
  xs: "h-7 px-2.5 text-label-xs gap-1.5 rounded-md",
  sm: "h-8 px-3 text-label-sm gap-1.5 rounded-md",
  md: "h-10 px-4 text-label-md gap-2 rounded-lg",
  lg: "h-12 px-5 text-label-lg gap-2 rounded-lg",
  xl: "h-14 px-6 text-body-lg gap-2.5 rounded-xl",
};

const variantClasses = {
  // Primary — Brand color, high emphasis
  primary: [
    "bg-brand-600 text-white",
    "shadow-sm",
    // Hover
    "hover:bg-brand-500 hover:shadow-md",
    // Active (pressed)
    "active:bg-brand-700 active:shadow-sm active:scale-[0.98]",
    // Focus
    "focus-visible:outline-brand-500 focus-visible:ring-2 focus-visible:ring-brand-500/20",
  ].join(" "),

  // Secondary — Neutral, medium emphasis
  secondary: [
    "bg-surface-200 text-surface-900",
    "border border-surface-400/80",
    "shadow-xs",
    // Hover
    "hover:bg-surface-300 hover:border-surface-500",
    // Active
    "active:bg-surface-400 active:scale-[0.98]",
    // Focus
    "focus-visible:outline-surface-500 focus-visible:ring-2 focus-visible:ring-surface-500/20",
  ].join(" "),

  // Ghost — Transparent, low emphasis
  ghost: [
    "bg-transparent text-surface-800",
    // Hover
    "hover:bg-surface-200 hover:text-surface-950",
    // Active
    "active:bg-surface-300 active:scale-[0.98]",
    // Focus
    "focus-visible:outline-surface-500 focus-visible:ring-2 focus-visible:ring-surface-500/20",
  ].join(" "),

  // Danger — Destructive actions
  danger: [
    "bg-danger-600 text-white",
    "shadow-sm",
    // Hover
    "hover:bg-danger-500 hover:shadow-md",
    // Active
    "active:bg-danger-700 active:shadow-sm active:scale-[0.98]",
    // Focus
    "focus-visible:outline-danger-500 focus-visible:ring-2 focus-visible:ring-danger-500/20",
  ].join(" "),
};

const disabledClasses = "opacity-50 cursor-not-allowed pointer-events-none";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      variant = "primary",
      size = "md",
      disabled = false,
      loading = false,
      icon,
      iconRight,
      fullWidth = false,
      type = "button",
      onClick,
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        onClick={onClick}
        aria-busy={loading}
        aria-disabled={isDisabled}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center font-medium",
          "transition-all duration-200 ease-premium",
          "select-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2",

          // Variant
          variantClasses[variant],

          // Size
          sizeClasses[size],

          // States
          isDisabled && disabledClasses,

          // Full width
          fullWidth && "w-full",

          className
        )}
      >
        {loading ? (
          <svg
            className="animate-spin -ml-0.5 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : icon ? (
          <span className="shrink-0">{icon}</span>
        ) : null}
        {children}
        {iconRight && !loading && (
          <span className="shrink-0">{iconRight}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
