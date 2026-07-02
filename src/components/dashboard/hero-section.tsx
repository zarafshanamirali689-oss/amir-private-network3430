"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/* ════════════════════════════════════════════════════════════════
   HERO SECTION — First Impression
   
   The first thing users see.
   Large title. Elegant subtitle. Beautiful spacing.
   One primary action. One secondary action.
   ════════════════════════════════════════════════════════════════ */

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  primaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  badge?: {
    label: string;
    variant?: "success" | "warning" | "info";
  };
}

export function HeroSection({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  badge,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* ── Background Gradient ──────────────────────────────── */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-600/5 rounded-full blur-3xl" />
      </div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="relative py-12 space-y-6">
        {/* Badge */}
        {badge && (
          <div
            className={cn(
              "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
              "text-caption-md font-medium",
              "transition-all duration-300",
              badge.variant === "success" && "bg-success-500/10 text-success-400 border border-success-500/20",
              badge.variant === "warning" && "bg-warning-500/10 text-warning-400 border border-warning-500/20",
              badge.variant === "info" && "bg-info-500/10 text-info-400 border border-info-500/20"
            )}
          >
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse-subtle",
              badge.variant === "success" && "bg-success-400",
              badge.variant === "warning" && "bg-warning-400",
              badge.variant === "info" && "bg-info-400"
            )} />
            {badge.label}
          </div>
        )}

        {/* Title */}
        <div className="max-w-2xl">
          <h1 className="text-display-sm text-surface-950 leading-tight">
            {title}
          </h1>
        </div>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-body-xl text-surface-700 max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Actions */}
        {(primaryAction || secondaryAction) && (
          <div className="flex items-center gap-4 pt-2">
            {primaryAction && (
              <Button
                size="lg"
                onClick={primaryAction.onClick}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                {primaryAction.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                variant="secondary"
                size="lg"
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
