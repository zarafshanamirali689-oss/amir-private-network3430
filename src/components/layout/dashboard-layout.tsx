"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { allNavItems } from "@/config/nav.config";

/* ════════════════════════════════════════════════════════════════
   DASHBOARD LAYOUT — Complete Dashboard Shell
   
   Desktop: Floating sidebar with content offset
   Mobile: Hidden sidebar with hamburger menu
   
   Asymmetrical composition. Rhythm. Visual flow.
   Premium operating system feel.
   ════════════════════════════════════════════════════════════════ */

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isDesktop } = useBreakpoint();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close mobile sidebar when switching to desktop
  useEffect(() => {
    if (isDesktop && mobileOpen) {
      setMobileOpen(false);
    }
  }, [isDesktop, mobileOpen]);

  return (
    <div className="min-h-screen bg-surface-50">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <Sidebar
        items={allNavItems}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* ── Main Content Area ───────────────────────────────── */}
      <div
        className={cn(
          "transition-all duration-300 ease-premium",
          "min-h-screen",
          // Mobile: no offset
          "ml-0",
          // Desktop: offset for floating sidebar
          "lg:ml-[280px]",
          sidebarCollapsed && "lg:ml-[88px]"
        )}
      >
        {/* ── Header ────────────────────────────────────────── */}
        <Header
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Dashboard" },
          ]}
          onMenuToggle={() => setMobileOpen(!mobileOpen)}
        />

        {/* ── Page Content ──────────────────────────────────── */}
        <main
          className={cn(
            "p-4 md:p-8",
            "transition-opacity duration-500",
            mounted ? "opacity-100" : "opacity-0"
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
