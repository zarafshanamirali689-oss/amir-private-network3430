"use client";

import { forwardRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Search, Menu, ChevronRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";

/* ════════════════════════════════════════════════════════════════
   HEADER — Premium Top Bar
   
   Desktop: Full search bar, breadcrumbs, profile
   Mobile: Hamburger menu, mobile search icon
   
   Large breathing space. Beautiful typography. Soft blur.
   ════════════════════════════════════════════════════════════════ */

interface HeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
  showSearch?: boolean;
  showProfile?: boolean;
  onMenuToggle?: () => void;
}

export const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      title,
      subtitle,
      breadcrumbs,
      actions,
      showSearch = true,
      showProfile = true,
      onMenuToggle,
    },
    ref
  ) => {
    const [searchFocused, setSearchFocused] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    return (
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-30",
          "h-20",
          // Glass effect
          "bg-surface-50/70 backdrop-blur-xl",
          "border-b border-surface-300/30",
          // Layout
          "flex items-center justify-between",
          // Responsive padding
          "px-4 md:px-8"
        )}
      >
        {/* ── Left Section ──────────────────────────────────── */}
        <div className="flex items-center gap-4">
          {/* Mobile hamburger menu */}
          {onMenuToggle && (
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-xl hover:bg-surface-200/60 transition-colors duration-200"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-surface-700" />
            </button>
          )}

          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="hidden lg:flex items-center gap-2">
              {breadcrumbs.map((crumb, index) => (
                <span key={index} className="flex items-center gap-2">
                  {index > 0 && (
                    <ChevronRight
                      className="w-4 h-4 text-surface-500"
                      aria-hidden="true"
                    />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="text-caption-md text-surface-600 hover:text-surface-900 transition-colors duration-200"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-caption-md text-surface-900 font-medium">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {/* Title & Subtitle */}
          {title && (
            <div className="flex flex-col">
              <h1 className="text-h3 text-surface-950">{title}</h1>
              {subtitle && (
                <p className="text-body-sm text-surface-700 mt-0.5 hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>

        {/* ── Right Section ─────────────────────────────────── */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Mobile search icon */}
          {showSearch && (
            <button
              className="md:hidden p-2 rounded-xl hover:bg-surface-200/60 transition-colors duration-200"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-surface-600" />
            </button>
          )}

          {/* Desktop search bar */}
          {showSearch && (
            <div className="relative hidden md:block">
              <div
                className={cn(
                  "flex items-center gap-2",
                  "w-64 h-9 px-3",
                  "bg-surface-100 border border-surface-300/50 rounded-xl",
                  "transition-all duration-200 ease-premium",
                  searchFocused
                    ? "border-brand-500/50 ring-2 ring-brand-500/10 w-80"
                    : "hover:border-surface-400"
                )}
              >
                <Search className="w-4 h-4 text-surface-500 shrink-0" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className="flex-1 bg-transparent text-body-sm text-surface-950 placeholder:text-surface-500 focus:outline-none"
                />
                <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-caption-xs text-surface-500 bg-surface-200/60 border border-surface-300/50 rounded">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </div>
          )}

          {/* Actions */}
          {actions && (
            <div className="flex items-center gap-2">{actions}</div>
          )}

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Status indicator */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-success-500/10 border border-success-500/20 rounded-xl">
            <div className="w-2 h-2 rounded-full bg-success-400 animate-pulse-subtle" />
            <span className="text-caption-sm text-success-400 font-medium">
              Connected
            </span>
          </div>

          {/* Profile */}
          {showProfile && (
            <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-xl hover:bg-surface-200/60 transition-colors duration-200">
              <div className="hidden lg:flex flex-col items-end">
                <span className="text-label-md text-surface-900">
                  Amir
                </span>
                <span className="text-caption-xs text-surface-600">
                  Admin
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-surface-300 to-surface-400 flex items-center justify-center border border-surface-400/50">
                <span className="text-surface-950 font-semibold text-sm">
                  A
                </span>
              </div>
            </button>
          )}
        </div>
      </header>
    );
  }
);

Header.displayName = "Header";
