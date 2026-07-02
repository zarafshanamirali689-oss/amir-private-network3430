"use client";

import { useState, useEffect } from "react";
import { BREAKPOINTS } from "@/config/constants";

type Breakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

/**
 * Hook for responsive breakpoint detection
 */
export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("lg");
  const [width, setWidth] = useState(1024);

  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      setWidth(w);

      if (w < BREAKPOINTS.sm) setBreakpoint("sm");
      else if (w < BREAKPOINTS.md) setBreakpoint("md");
      else if (w < BREAKPOINTS.lg) setBreakpoint("lg");
      else if (w < BREAKPOINTS.xl) setBreakpoint("xl");
      else setBreakpoint("2xl");
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width < BREAKPOINTS.md;
  const isTablet = width >= BREAKPOINTS.md && width < BREAKPOINTS.lg;
  const isDesktop = width >= BREAKPOINTS.lg;

  return { breakpoint, width, isMobile, isTablet, isDesktop };
}
