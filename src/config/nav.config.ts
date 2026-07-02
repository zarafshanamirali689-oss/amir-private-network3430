import {
  LayoutDashboard,
  CreditCard,
  Users,
  Globe,
  Settings,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

/* ════════════════════════════════════════════════════════════════
   NAVIGATION CONFIG — Centralized Navigation Definition
   
   Single source of truth for all navigation items.
   Labels use i18n keys for multi-language support.
   ════════════════════════════════════════════════════════════════ */

export interface NavItem {
  labelKey: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  active?: boolean;
}

// ── Primary Navigation ──────────────────────────────────────────
export const primaryNavItems: NavItem[] = [
  {
    labelKey: "nav.dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    labelKey: "nav.subscriptions",
    href: "/subscriptions",
    icon: CreditCard,
  },
  {
    labelKey: "nav.users",
    href: "/users",
    icon: Users,
  },
  {
    labelKey: "nav.vpn",
    href: "/vpn",
    icon: Globe,
  },
];

// ── Secondary Navigation ────────────────────────────────────────
export const secondaryNavItems: NavItem[] = [
  {
    labelKey: "nav.settings",
    href: "/settings",
    icon: Settings,
  },
  {
    labelKey: "nav.help",
    href: "/help",
    icon: HelpCircle,
  },
];

// ── All Navigation Items ────────────────────────────────────────
export const allNavItems: NavItem[] = [...primaryNavItems, ...secondaryNavItems];
