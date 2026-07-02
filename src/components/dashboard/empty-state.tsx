"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

/* ════════════════════════════════════════════════════════════════
   EMPTY STATE — Intentional Empty Spaces
   
   Every empty state should feel intentional.
   Elegant illustration. Helpful copy.
   Never leave blank spaces.
   ════════════════════════════════════════════════════════════════ */

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  variant?: "default" | "compact";
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  variant = "default",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        variant === "default" && "py-16 px-8",
        variant === "compact" && "py-10 px-6",
        className
      )}
    >
      {/* ── Icon / Illustration ──────────────────────────────── */}
      {icon ? (
        <div className="mb-6">
          <div className="w-20 h-20 rounded-2xl bg-surface-200/60 border border-surface-300/40 flex items-center justify-center">
            <div className="text-surface-500">
              {icon}
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 relative">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-brand-500/5 rounded-3xl blur-2xl scale-150" />
          <div className="relative w-20 h-20 rounded-2xl bg-surface-200/60 border border-surface-300/40 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-surface-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>
        </div>
      )}

      {/* ── Content ──────────────────────────────────────────── */}
      <h3 className="text-h4 text-surface-950 mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-body-md text-surface-700 max-w-sm">
          {description}
        </p>
      )}

      {/* ── Action ───────────────────────────────────────────── */}
      {action && (
        <div className="mt-6">
          {action.href ? (
            <Link
              href={action.href}
              className={cn(
                "inline-flex items-center gap-2",
                "h-10 px-5",
                "bg-brand-600 text-white",
                "text-label-md font-medium",
                "rounded-xl",
                "shadow-sm",
                "hover:bg-brand-500 hover:shadow-md",
                "active:bg-brand-700 active:shadow-sm active:scale-[0.98]",
                "transition-all duration-200 ease-premium"
              )}
            >
              {action.label}
            </Link>
          ) : (
            <button
              onClick={action.onClick}
              className={cn(
                "inline-flex items-center gap-2",
                "h-10 px-5",
                "bg-brand-600 text-white",
                "text-label-md font-medium",
                "rounded-xl",
                "shadow-sm",
                "hover:bg-brand-500 hover:shadow-md",
                "active:bg-brand-700 active:shadow-sm active:scale-[0.98]",
                "transition-all duration-200 ease-premium"
              )}
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
