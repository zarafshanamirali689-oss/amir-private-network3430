// ── App Constants ─────────────────────────────────────────────

export const APP_NAME = "Amir Private Network";
export const APP_VERSION = "0.1.0";
export const APP_DESCRIPTION = "Premium private network dashboard";

// ── Layout Constants ──────────────────────────────────────────

export const LAYOUT = {
  sidebar: {
    width: 260,
    collapsedWidth: 68,
    mobileWidth: "100vw",
  },
  header: {
    height: 80,
  },
  content: {
    maxWidth: 1400,
    padding: {
      mobile: 16,
      tablet: 24,
      desktop: 32,
    },
  },
} as const;

// ── Breakpoints (reference - use Tailwind responsive prefixes) ─

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// ── Animation Constants ───────────────────────────────────────

export const ANIMATION = {
  duration: {
    fast: 150,
    normal: 200,
    slow: 250,
    slower: 300,
  },
  easing: {
    premium: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "cubic-bezier(0.175, 0.885, 0.32, 1.1)",
  },
} as const;

// ── Z-Index Scale ─────────────────────────────────────────────

export const Z_INDEX = {
  base: 0,
  dropdown: 50,
  sticky: 100,
  overlay: 200,
  modal: 300,
  popover: 400,
  toast: 500,
  tooltip: 600,
} as const;

// ── Storage Keys ──────────────────────────────────────────────

export const STORAGE_KEYS = {
  theme: "amir-theme",
  sidebar: "amir-sidebar-state",
  sidebarCollapsed: "amir-sidebar-collapsed",
} as const;

// ── Routes ────────────────────────────────────────────────────

export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  settings: "/settings",
  profile: "/profile",
} as const;
