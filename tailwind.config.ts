import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // ══════════════════════════════════════════════════════════
      // COLOR SYSTEM — Semantic Dark Palette
      // Inspired by: Linear, Raycast, Vercel
      // ══════════════════════════════════════════════════════════
      colors: {
        // ── Brand (Primary) ──────────────────────────────────
        // Electric blue — confident, modern, trustworthy
        brand: {
          50: "#f0f4ff",
          100: "#dbe4ff",
          200: "#bac8ff",
          300: "#91a7ff",
          400: "#748ffc",
          500: "#5c7cfa",
          600: "#4c6ef5",
          700: "#4263eb",
          800: "#3b5bdb",
          900: "#364fc7",
          950: "#2b3fa0",
        },

        // ── Surface (Dark Mode Layers) ───────────────────────
        // Deep navy with subtle blue undertone
        // 0=void, 50=app, 100=card, 200=elevated, 300=hover
        surface: {
          0: "#08090d",      // Void — deepest black
          50: "#0c0d14",     // App background
          100: "#111219",    // Card / panel background
          200: "#171822",    // Elevated surface
          300: "#1e1f2c",    // Hover state
          400: "#272838",    // Active / pressed
          500: "#32334a",    // Border subtle
          600: "#434462",    // Border medium
          700: "#5c5d7a",    // Border strong
          800: "#7e7fa0",    // Text secondary
          900: "#a8a9c4",    // Text primary
          950: "#e2e3f0",    // Text bright / headings
        },

        // ── Success ──────────────────────────────────────────
        // Emerald green — calm, positive
        success: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },

        // ── Warning ──────────────────────────────────────────
        // Amber — attention, caution
        warning: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          950: "#451a03",
        },

        // ── Danger ───────────────────────────────────────────
        // Red — urgent, destructive
        danger: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
          950: "#450a0a",
        },

        // ── Info ─────────────────────────────────────────────
        // Cyan — informational, calm
        info: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
      },

      // ══════════════════════════════════════════════════════════
      // TYPOGRAPHY — Premium Type Scale
      // Inspired by: Apple SF Pro, Linear
      // ══════════════════════════════════════════════════════════
      fontSize: {
        // Display — Hero sections, marketing
        "display-2xl": ["4.5rem", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-xl": ["3.75rem", { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "700" }],
        "display-lg": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "700" }],
        "display-md": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-sm": ["1.875rem", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-xs": ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.015em", fontWeight: "600" }],

        // Headings — Page sections
        "h1": ["1.75rem", { lineHeight: "2.25rem", letterSpacing: "-0.02em", fontWeight: "600" }],
        "h2": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.02em", fontWeight: "600" }],
        "h3": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.015em", fontWeight: "600" }],
        "h4": ["1.125rem", { lineHeight: "1.5rem", letterSpacing: "-0.01em", fontWeight: "600" }],
        "h5": ["1rem", { lineHeight: "1.5rem", letterSpacing: "-0.01em", fontWeight: "500" }],
        "h6": ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "0", fontWeight: "500" }],

        // Body — Content
        "body-xl": ["1.125rem", { lineHeight: "1.75rem", fontWeight: "400" }],
        "body-lg": ["1rem", { lineHeight: "1.5rem", fontWeight: "400" }],
        "body-md": ["0.875rem", { lineHeight: "1.5rem", fontWeight: "400" }],
        "body-sm": ["0.8125rem", { lineHeight: "1.25rem", fontWeight: "400" }],
        "body-xs": ["0.75rem", { lineHeight: "1rem", fontWeight: "400" }],

        // Caption — Labels, metadata
        "caption-lg": ["0.8125rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "caption-md": ["0.75rem", { lineHeight: "1rem", fontWeight: "500" }],
        "caption-sm": ["0.6875rem", { lineHeight: "1rem", fontWeight: "500" }],
        "caption-xs": ["0.625rem", { lineHeight: "0.875rem", fontWeight: "500" }],

        // Label — Buttons, inputs
        "label-lg": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "label-md": ["0.8125rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "label-sm": ["0.75rem", { lineHeight: "1rem", fontWeight: "500" }],
        "label-xs": ["0.6875rem", { lineHeight: "1rem", fontWeight: "500" }],

        // Metric — Numbers, stats
        "metric-3xl": ["3rem", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "600" }],
        "metric-2xl": ["2.25rem", { lineHeight: "1", letterSpacing: "-0.025em", fontWeight: "600" }],
        "metric-xl": ["1.875rem", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "metric-lg": ["1.5rem", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "metric-md": ["1.25rem", { lineHeight: "1", letterSpacing: "-0.015em", fontWeight: "600" }],
        "metric-sm": ["1rem", { lineHeight: "1", letterSpacing: "-0.01em", fontWeight: "600" }],

        // Mono — Code, technical
        "mono-lg": ["1rem", { lineHeight: "1.5rem" }],
        "mono-md": ["0.875rem", { lineHeight: "1.5rem" }],
        "mono-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        "mono-xs": ["0.75rem", { lineHeight: "1rem" }],
      },

      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "Consolas",
          "monospace",
        ],
      },

      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },

      // ══════════════════════════════════════════════════════════
      // SPACING — 8px Grid System
      // Everything follows this rhythm
      // ══════════════════════════════════════════════════════════
      spacing: {
        "0": "0",
        "px": "1px",
        "0.5": "0.125rem",   // 2px
        "1": "0.25rem",      // 4px
        "1.5": "0.375rem",   // 6px
        "2": "0.5rem",       // 8px
        "2.5": "0.625rem",   // 10px
        "3": "0.75rem",      // 12px
        "3.5": "0.875rem",   // 14px
        "4": "1rem",         // 16px
        "5": "1.25rem",      // 20px
        "6": "1.5rem",       // 24px
        "7": "1.75rem",      // 28px
        "8": "2rem",         // 32px
        "9": "2.25rem",      // 36px
        "10": "2.5rem",      // 40px
        "11": "2.75rem",     // 44px
        "12": "3rem",        // 48px
        "14": "3.5rem",      // 56px
        "16": "4rem",        // 64px
        "20": "5rem",        // 80px
        "24": "6rem",        // 96px
        "28": "7rem",        // 112px
        "32": "8rem",        // 128px
        "36": "9rem",        // 144px
        "40": "10rem",       // 160px
        "44": "11rem",       // 176px
        "48": "12rem",       // 192px
        "52": "13rem",       // 208px
        "56": "14rem",       // 224px
        "60": "15rem",       // 240px
        "64": "16rem",       // 256px
        "72": "18rem",       // 288px
        "80": "20rem",       // 320px
        "96": "24rem",       // 384px
      },

      // ══════════════════════════════════════════════════════════
      // BORDER RADIUS — Consistent Softness
      // Inspired by: Apple, Linear
      // ══════════════════════════════════════════════════════════
      borderRadius: {
        "none": "0",
        "sm": "0.25rem",     // 4px — Subtle
        "DEFAULT": "0.375rem", // 6px — Default
        "md": "0.5rem",      // 8px — Standard
        "lg": "0.75rem",     // 12px — Cards
        "xl": "1rem",        // 16px — Modals
        "2xl": "1.25rem",    // 20px — Large panels
        "3xl": "1.5rem",     // 24px — Feature cards
        "4xl": "2rem",       // 32px — Hero sections
        "full": "9999px",    // Pill shape
      },

      // ══════════════════════════════════════════════════════════
      // SHADOWS — Depth & Hierarchy
      // Very soft, very premium
      // ══════════════════════════════════════════════════════════
      boxShadow: {
        // Surface shadows — for cards, panels
        "xs": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "sm": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "DEFAULT": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "md": "0 4px 6px -1px rgb(0 0 0 / 0.15), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "lg": "0 10px 15px -3px rgb(0 0 0 / 0.15), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        "xl": "0 20px 25px -5px rgb(0 0 0 / 0.15), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",

        // Glow shadows — for focus, active states
        "glow-xs": "0 0 8px -2px rgb(76 110 245 / 0.15)",
        "glow-sm": "0 0 12px -3px rgb(76 110 245 / 0.2)",
        "glow": "0 0 20px -4px rgb(76 110 245 / 0.25)",
        "glow-lg": "0 0 30px -6px rgb(76 110 245 / 0.3)",
        "glow-xl": "0 0 40px -8px rgb(76 110 245 / 0.35)",

        // Semantic glows
        "glow-success": "0 0 16px -4px rgb(16 185 129 / 0.25)",
        "glow-warning": "0 0 16px -4px rgb(245 158 11 / 0.25)",
        "glow-danger": "0 0 16px -4px rgb(239 68 68 / 0.25)",
        "glow-info": "0 0 16px -4px rgb(6 182 212 / 0.25)",

        // Inner shadows
        "inner-sm": "inset 0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "inner": "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
        "inner-lg": "inset 0 4px 6px 0 rgb(0 0 0 / 0.05)",
      },

      // ══════════════════════════════════════════════════════════
      // MOTION — Animation Tokens
      // Fast, elegant, never distracting
      // ══════════════════════════════════════════════════════════
      transitionDuration: {
        "0": "0ms",
        "75": "75ms",
        "100": "100ms",
        "150": "150ms",
        "200": "200ms",
        "250": "250ms",
        "300": "300ms",
        "400": "400ms",
        "500": "500ms",
      },

      transitionTimingFunction: {
        // Premium easing — smooth, natural
        "premium": "cubic-bezier(0.4, 0, 0.2, 1)",
        "premium-in": "cubic-bezier(0.4, 0, 1, 1)",
        "premium-out": "cubic-bezier(0, 0, 0.2, 1)",
        "premium-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",

        // Spring — for micro-interactions
        "spring": "cubic-bezier(0.175, 0.885, 0.32, 1.1)",
        "spring-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",

        // Bounce — for playful moments
        "bounce": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },

      keyframes: {
        // ── Fade variants ──────────────────────────────────
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },

        // ── Scale variants ─────────────────────────────────
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "scale-out": {
          "0%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(0.95)" },
        },

        // ── Slide variants ─────────────────────────────────
        "slide-in-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "slide-in-down": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "slide-in-left": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },

        // ── Spin & pulse ───────────────────────────────────
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },

        // ── Shimmer (loading states) ───────────────────────
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },

      animation: {
        // Duration tokens
        "fade-in": "fade-in 200ms ease-out",
        "fade-out": "fade-out 150ms ease-in",
        "fade-in-up": "fade-in-up 250ms ease-out",
        "fade-in-down": "fade-in-down 250ms ease-out",
        "fade-in-left": "fade-in-left 250ms ease-out",
        "fade-in-right": "fade-in-right 250ms ease-out",

        "scale-in": "scale-in 200ms ease-out",
        "scale-out": "scale-out 150ms ease-in",

        "slide-in-up": "slide-in-up 300ms ease-out",
        "slide-in-down": "slide-in-down 300ms ease-out",
        "slide-in-left": "slide-in-left 300ms ease-out",
        "slide-in-right": "slide-in-right 300ms ease-out",

        "spin-slow": "spin-slow 3s linear infinite",
        "pulse-subtle": "pulse-subtle 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
