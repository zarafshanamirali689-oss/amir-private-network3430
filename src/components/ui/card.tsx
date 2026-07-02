import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { CardProps } from "@/types";

/* ════════════════════════════════════════════════════════════════
   CARD COMPONENT — Visual Identity System
   
   Cards are physical objects in the digital space.
   They have depth, softness, and subtle hover states.
   
   Variants: Default, Interactive, Glass
   Padding: xs, sm, md, lg, xl
   ════════════════════════════════════════════════════════════════ */

const paddingClasses = {
  xs: "p-3",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
  xl: "p-8",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      children,
      interactive = false,
      padding = "md",
      onClick,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        className={cn(
          // Base styles — Physical object feel
          "bg-surface-100 rounded-xl",
          "border border-surface-300/50",
          "shadow-sm",

          // Padding
          paddingClasses[padding],

          // Interactive states
          interactive && [
            "cursor-pointer",
            "transition-all duration-200 ease-premium",
            "hover:border-surface-400/80",
            "hover:shadow-md",
            "hover:-translate-y-0.5",
            "active:translate-y-0",
            "active:shadow-sm",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
          ],

          className
        )}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

/* ════════════════════════════════════════════════════════════════
   CARD SUB-COMPONENTS — Composable Building Blocks
   ════════════════════════════════════════════════════════════════ */

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("mb-4", className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn("text-h4 text-surface-950", className)}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn("text-body-sm text-surface-800 mt-1", className)}>
      {children}
    </p>
  );
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("mt-4 pt-4 border-t border-surface-300/50", className)}>
      {children}
    </div>
  );
}
