import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import type { InputProps } from "@/types";

/* ════════════════════════════════════════════════════════════════
   INPUT COMPONENT — Visual Identity System
   
   States: Default → Hover → Focus → Error → Disabled
   Features: Labels, Icons, Helper text, Error messages
   ════════════════════════════════════════════════════════════════ */

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      placeholder,
      value,
      defaultValue,
      disabled = false,
      readOnly = false,
      error,
      label,
      helperText,
      icon,
      iconRight,
      onChange,
      onFocus,
      onBlur,
    },
    ref
  ) => {
    const id = useId();
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label
            htmlFor={id}
            className="block text-label-md text-surface-800 mb-1.5"
          >
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative">
          {/* Left icon */}
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-600 pointer-events-none">
              {icon}
            </div>
          )}

          {/* Input element */}
          <input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            readOnly={readOnly}
            onChange={(e) => onChange?.(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={
              error ? errorId : helperText ? helperId : undefined
            }
            className={cn(
              // Base
              "w-full h-10 bg-surface-100 text-surface-950",
              "border rounded-lg text-body-md",
              "placeholder:text-surface-600",
              "transition-all duration-200 ease-premium",

              // Default state
              !error && !disabled && [
                "border-surface-400/80",
                "hover:border-surface-500",
                "hover:bg-surface-200/50",
                "focus:outline-none focus:border-brand-500 focus:bg-surface-100",
                "focus:ring-2 focus:ring-brand-500/15",
              ],

              // Error state
              error && [
                "border-danger-500",
                "bg-danger-500/5",
                "focus:outline-none focus:border-danger-500",
                "focus:ring-2 focus:ring-danger-500/15",
              ],

              // Disabled state
              disabled && "opacity-50 cursor-not-allowed bg-surface-200/50",

              // Read only
              readOnly && "cursor-default",

              // Icon padding
              icon ? "pl-10" : "pl-3.5",
              iconRight ? "pr-10" : "pr-3.5",

              className
            )}
          />

          {/* Right icon */}
          {iconRight && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-600">
              {iconRight}
            </div>
          )}
        </div>

        {/* Helper text / Error message */}
        {(error || helperText) && (
          <p
            id={error ? errorId : helperId}
            className={cn(
              "mt-1.5 text-caption-md",
              error ? "text-danger-400" : "text-surface-600"
            )}
            role={error ? "alert" : undefined}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
