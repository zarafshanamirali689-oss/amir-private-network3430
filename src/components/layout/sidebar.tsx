"use client";

import { forwardRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { X, PanelLeftClose } from "lucide-react";
import type { NavItem } from "@/config/nav.config";
import { useLocale } from "@/hooks/use-locale";

/* ════════════════════════════════════════════════════════════════
   SIDEBAR — Premium Navigation Experience
   
   Desktop: Floating sidebar with glass effect
   Mobile: Slide-in overlay with backdrop
   
   Inspired by: Linear, Raycast, Apple
   ════════════════════════════════════════════════════════════════ */

interface SidebarProps {
  items: NavItem[];
  collapsed?: boolean;
  mobileOpen?: boolean;
  onToggle?: () => void;
  onMobileClose?: () => void;
}

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  ({ items, collapsed = false, mobileOpen = false, onToggle, onMobileClose }, ref) => {
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const { t } = useLocale();

    // Close on Escape key (mobile)
    useEffect(() => {
      function handleEscape(e: KeyboardEvent) {
        if (e.key === "Escape") onMobileClose?.();
      }
      if (mobileOpen) {
        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
      }
    }, [mobileOpen, onMobileClose]);

    // Lock body scroll when mobile sidebar is open
    useEffect(() => {
      if (mobileOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [mobileOpen]);

    const handleBackdropClick = useCallback(() => {
      onMobileClose?.();
    }, [onMobileClose]);

    return (
      <>
        {/* ── Mobile Backdrop ─────────────────────────────────── */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden animate-fade-in"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />
        )}

        {/* ── Sidebar ─────────────────────────────────────────── */}
        <aside
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={cn(
            "flex flex-col",
            "transition-all duration-300 ease-premium",

            // ── Desktop: Floating sidebar ─────────────────────
            "lg:fixed lg:top-3 lg:bottom-3 lg:left-3",
            "lg:z-40",
            collapsed ? "lg:w-[68px]" : "lg:w-[260px]",
            "lg:bg-surface-100/80 lg:backdrop-blur-xl",
            "lg:border lg:border-surface-300/40",
            "lg:rounded-2xl",
            "lg:shadow-lg",

            // ── Mobile: Full-height slide-in ──────────────────
            "max-lg:fixed max-lg:inset-y-0 max-lg:left-0",
            "max-lg:z-50",
            "max-lg:w-[280px]",
            "max-lg:bg-surface-50",
            "max-lg:shadow-xl",
            mobileOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full"
          )}
        >
          {/* ── Logo Area ─────────────────────────────────────── */}
          <div
            className={cn(
              "flex items-center",
              "px-4 h-16",
              "border-b border-surface-300/30"
            )}
          >
            {/* Mobile close button */}
            {mobileOpen && (
              <button
                onClick={onMobileClose}
                className="lg:hidden mr-3 p-1.5 rounded-lg hover:bg-surface-200/60 transition-colors duration-200"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-surface-600" />
              </button>
            )}

            {collapsed && !mobileOpen ? (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-glow-sm">
                <span className="text-white font-bold text-base">A</span>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shrink-0 shadow-glow-sm">
                  <span className="text-white font-bold text-base">A</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-surface-950 font-semibold text-label-md">
                    Amir Network
                  </span>
                  <span className="text-surface-600 text-caption-xs">
                    Private Dashboard
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* ── Navigation ────────────────────────────────────── */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHoveredItem(item.href)}
                      onMouseLeave={() => setHoveredItem(null)}
                      onClick={() => {
                        if (window.innerWidth < 1024) {
                          onMobileClose?.();
                        }
                      }}
                      className={cn(
                        "relative flex items-center gap-3",
                        "px-3 py-2.5 rounded-xl",
                        "text-label-md transition-all duration-200 ease-premium",
                        // Collapsed state (desktop only)
                        collapsed && "lg:justify-center lg:px-2",
                        // Active state
                        item.active
                          ? "bg-brand-600/10 text-brand-400"
                          : "text-surface-700 hover:text-surface-950",
                        // Hover effect
                        !item.active && hoveredItem === item.href && "bg-surface-200/60"
                      )}
                      title={collapsed ? t(item.labelKey) : undefined}
                    >
                      {/* Active indicator — elegant left bar */}
                      {item.active && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand-500 rounded-r-full" />
                      )}

                      {/* Icon */}
                      <Icon
                        className={cn(
                          "w-5 h-5 shrink-0",
                          "transition-colors duration-200",
                          item.active ? "text-brand-400" : "text-surface-600"
                        )}
                      />

                      {/* Label — always show on mobile, hide when collapsed on desktop */}
                      <span className={cn(
                        "flex-1 truncate",
                        "lg:hidden", // Always show on mobile
                        collapsed && "lg:hidden" // Hide when collapsed on desktop
                      )}>
                        {t(item.labelKey)}
                      </span>
                      <span className="hidden lg:flex flex-1 truncate">
                        {!collapsed && t(item.labelKey)}
                      </span>

                      {/* Badge */}
                      {item.badge && (
                        <span
                          className={cn(
                            "text-caption-xs font-medium px-1.5 py-0.5 rounded-full",
                            "transition-colors duration-200",
                            "lg:hidden", // Always show on mobile
                            collapsed && "lg:hidden",
                            item.active
                              ? "bg-brand-500/20 text-brand-400"
                              : "bg-surface-300/60 text-surface-600"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.badge && !collapsed && (
                        <span
                          className={cn(
                            "hidden lg:inline-flex text-caption-xs font-medium px-1.5 py-0.5 rounded-full",
                            "transition-colors duration-200",
                            item.active
                              ? "bg-brand-500/20 text-brand-400"
                              : "bg-surface-300/60 text-surface-600"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ── Bottom Section ────────────────────────────────── */}
          <div className="p-3 border-t border-surface-300/30">
            {/* Collapse toggle — desktop only */}
            <button
              onClick={onToggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className={cn(
                "w-full flex items-center gap-3",
                "px-3 py-2.5 rounded-xl",
                "text-surface-600 text-label-md",
                "hover:bg-surface-200/60 hover:text-surface-800",
                "transition-all duration-200 ease-premium",
                collapsed && "lg:justify-center lg:px-2",
                // Hide on mobile
                "lg:flex hidden"
              )}
            >
              <PanelLeftClose
                className={cn(
                  "w-5 h-5 transition-transform duration-300 ease-premium",
                  collapsed && "rotate-180"
                )}
              />
              {!collapsed && <span>Collapse</span>}
            </button>
          </div>
        </aside>
      </>
    );
  }
);

Sidebar.displayName = "Sidebar";
