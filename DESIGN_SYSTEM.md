# APNOS Design System

> Visual Identity System for Amir Private Network  
> Phase 2A — Design Foundation

---

## Design Philosophy

**Beautiful. Precise. Effortless.**

Inspired by: Zera Software Studio, Apple, Vercel, Linear, Raycast, Stripe

Every decision increases the perceived value of the product. The result feels like software created by a professional SaaS company.

---

## Color System

### Brand (Primary)
Electric blue — confident, modern, trustworthy

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-50` | `#f0f4ff` | Lightest tints |
| `brand-100` | `#dbe4ff` | Hover backgrounds |
| `brand-200` | `#bac8ff` | Active backgrounds |
| `brand-300` | `#91a7ff` | Text accents |
| `brand-400` | `#748ffc` | Links, secondary |
| `brand-500` | `#5c7cfa` | Focus rings |
| `brand-600` | `#4c6ef5` | Primary buttons |
| `brand-700` | `#4263eb` | Active buttons |
| `brand-800` | `#3b5bdb` | Dark accents |
| `brand-900` | `#364fc7` | Deepest brand |
| `brand-950` | `#2b3fa0` | Ultra dark |

### Surface (Dark Mode)
Deep navy with subtle blue undertone

| Token | Hex | Usage |
|-------|-----|-------|
| `surface-0` | `#08090d` | Void — deepest black |
| `surface-50` | `#0c0d14` | App background |
| `surface-100` | `#111219` | Card background |
| `surface-200` | `#171822` | Elevated surface |
| `surface-300` | `#1e1f2c` | Hover state |
| `surface-400` | `#272838` | Active / pressed |
| `surface-500` | `#32334a` | Border subtle |
| `surface-600` | `#434462` | Border medium |
| `surface-700` | `#5c5d7a` | Border strong |
| `surface-800` | `#7e7fa0` | Text secondary |
| `surface-900` | `#a8a9c4` | Text primary |
| `surface-950` | `#e2e3f0` | Text bright / headings |

### Semantic Colors

| Color | Primary | Usage |
|-------|---------|-------|
| `success` | `#10b981` | Positive states, confirmations |
| `warning` | `#f59e0b` | Caution, attention needed |
| `danger` | `#ef4444` | Errors, destructive actions |
| `info` | `#06b6d4` | Informational, neutral |

---

## Typography

### Font Families

- **Sans:** Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto
- **Mono:** JetBrains Mono, Fira Code, Consolas

### Type Scale

#### Display (Hero Sections)
| Token | Size | Line Height | Letter Spacing |
|-------|------|-------------|----------------|
| `display-2xl` | 72px | 1.0 | -0.03em |
| `display-xl` | 60px | 1.05 | -0.025em |
| `display-lg` | 48px | 1.1 | -0.025em |
| `display-md` | 36px | 1.15 | -0.02em |
| `display-sm` | 30px | 1.2 | -0.02em |
| `display-xs` | 24px | 1.25 | -0.015em |

#### Headings (Page Sections)
| Token | Size | Line Height | Letter Spacing |
|-------|------|-------------|----------------|
| `h1` | 28px | 36px | -0.02em |
| `h2` | 24px | 32px | -0.02em |
| `h3` | 20px | 28px | -0.015em |
| `h4` | 18px | 24px | -0.01em |
| `h5` | 16px | 24px | -0.01em |
| `h6` | 14px | 20px | 0 |

#### Body (Content)
| Token | Size | Line Height |
|-------|------|-------------|
| `body-xl` | 18px | 28px |
| `body-lg` | 16px | 24px |
| `body-md` | 14px | 24px |
| `body-sm` | 13px | 20px |
| `body-xs` | 12px | 16px |

#### Caption (Labels, Metadata)
| Token | Size | Line Height |
|-------|------|-------------|
| `caption-lg` | 13px | 20px |
| `caption-md` | 12px | 16px |
| `caption-sm` | 11px | 16px |
| `caption-xs` | 10px | 14px |

#### Label (Buttons, Inputs)
| Token | Size | Line Height |
|-------|------|-------------|
| `label-lg` | 14px | 20px |
| `label-md` | 13px | 20px |
| `label-sm` | 12px | 16px |
| `label-xs` | 11px | 16px |

#### Metric (Numbers, Stats)
| Token | Size | Line Height | Letter Spacing |
|-------|------|-------------|----------------|
| `metric-3xl` | 48px | 1.0 | -0.03em |
| `metric-2xl` | 36px | 1.0 | -0.025em |
| `metric-xl` | 30px | 1.0 | -0.02em |
| `metric-lg` | 24px | 1.0 | -0.02em |
| `metric-md` | 20px | 1.0 | -0.015em |
| `metric-sm` | 16px | 1.0 | -0.01em |

---

## Spacing System

**8px base grid.** Everything follows this rhythm.

| Token | Value | px |
|-------|-------|-----|
| `space-0` | 0 | 0px |
| `space-1` | 0.25rem | 4px |
| `space-2` | 0.5rem | 8px |
| `space-3` | 0.75rem | 12px |
| `space-4` | 1rem | 16px |
| `space-5` | 1.25rem | 20px |
| `space-6` | 1.5rem | 24px |
| `space-8` | 2rem | 32px |
| `space-10` | 2.5rem | 40px |
| `space-12` | 3rem | 48px |
| `space-16` | 4rem | 64px |
| `space-20` | 5rem | 80px |
| `space-24` | 6rem | 96px |

---

## Border Radius

Consistent corner radius for softness.

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Subtle elements |
| `radius-md` | 6px | Default |
| `radius-lg` | 8px | Cards, inputs |
| `radius-xl` | 12px | Modals, panels |
| `radius-2xl` | 16px | Large panels |
| `radius-3xl` | 20px | Feature cards |
| `radius-4xl` | 24px | Hero sections |
| `radius-full` | 9999px | Pill shape |

---

## Shadow System

Very soft, very premium.

### Surface Shadows
| Token | Usage |
|-------|-------|
| `shadow-xs` | Subtle lift |
| `shadow-sm` | Default cards |
| `shadow-md` | Elevated cards |
| `shadow-lg` | Dropdowns, popovers |
| `shadow-xl` | Modals |
| `shadow-2xl` | Floating elements |

### Glow Shadows
| Token | Usage |
|-------|-------|
| `glow-xs` | Subtle focus |
| `glow-sm` | Button focus |
| `glow` | Input focus |
| `glow-lg` | Active state |
| `glow-xl` | Highlight |

### Semantic Glows
| Token | Usage |
|-------|-------|
| `glow-success` | Success focus |
| `glow-warning` | Warning focus |
| `glow-danger` | Error focus |
| `glow-info` | Info focus |

---

## Glass System

Use **sparingly** — for overlays, floating panels.

| Class | Opacity | Blur | Border |
|-------|---------|------|--------|
| `.glass` | 80% | xl | 300/50 |
| `.glass-subtle` | 50% | lg | 300/30 |
| `.glass-strong` | 90% | 2xl | 300/60 |
| `.glass-elevated` | 80% | xl | 400/50 + shadow-lg |

### When to Use
- Command palettes (Raycast-style)
- Floating toolbars
- Modal backgrounds
- Overlay panels

### When NOT to Use
- Main content areas
- Sidebar navigation
- Cards (use solid backgrounds)
- Forms

---

## Glow System

Glow communicates **hierarchy**, never decoration.

| Level | Usage |
|-------|-------|
| `glow-xs` | Subtle focus indicator |
| `glow-sm` | Button focus ring |
| `glow` | Input focus ring |
| `glow-lg` | Active/selected state |
| `glow-xl` | Primary action highlight |

### Rules
1. Only use on interactive elements
2. Never combine with shadows (pick one)
3. Keep opacity low (15-35%)
4. Match glow color to element color

---

## Motion System

Fast, elegant, **never distracting**.

### Duration Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `duration-instant` | 0ms | Immediate feedback |
| `duration-fast` | 100ms | Micro-interactions |
| `duration-normal` | 200ms | Standard transitions |
| `duration-slow` | 300ms | Complex animations |
| `duration-slower` | 400ms | Page transitions |

### Easing Tokens
| Token | Curve | Usage |
|-------|-------|-------|
| `ease-default` | cubic-bezier(0.4, 0, 0.2, 1) | Standard motion |
| `ease-in` | cubic-bezier(0.4, 0, 1, 1) | Exiting elements |
| `ease-out` | cubic-bezier(0, 0, 0.2, 1) | Entering elements |
| `ease-spring` | cubic-bezier(0.175, 0.885, 0.32, 1.1) | Micro-interactions |

### Animation Tokens
| Token | Duration | Easing |
|-------|----------|--------|
| `animate-fade-in` | 200ms | ease-out |
| `animate-fade-in-up` | 250ms | ease-out |
| `animate-fade-in-down` | 250ms | ease-out |
| `animate-scale-in` | 200ms | ease-out |
| `animate-slide-in-right` | 300ms | ease-out |
| `animate-shimmer` | 2s | linear |

### Rules
1. **180-250ms** for most transitions
2. **Never exceed 300ms** for UI feedback
3. Use **ease-out** for entering elements
4. Use **ease-in** for exiting elements
5. Avoid flashy effects
6. Animations must **improve understanding**

---

## Component Rules

### Buttons
- **4 variants:** Primary, Secondary, Ghost, Danger
- **5 sizes:** xs, sm, md, lg, xl
- **States:** Default → Hover → Active → Focus → Disabled → Loading
- **Always:** `font-medium`, rounded corners, smooth transitions

### Inputs
- **States:** Default → Hover → Focus → Error → Disabled
- **Features:** Labels, Icons, Helper text, Error messages
- **Always:** Clear focus ring, proper label association

### Cards
- **Physical objects** with depth and softness
- **States:** Default → Hover (interactive) → Active
- **Always:** Rounded corners, subtle border, soft shadow

### Badges
- **5 variants:** Success, Warning, Danger, Info, Neutral
- **4 sizes:** xs, sm, md, lg
- **Optional:** Dot indicator for status

---

## Icon Philosophy

- **Minimal** — Line icons, not filled
- **Rounded** — Consistent radius
- **Modern** — 1.5-2px stroke width
- **Consistent** — Same grid, same optical size

Recommended libraries:
- [Lucide](https://lucide.dev) — Clean, consistent
- [Phosphor](https://phosphoricons.com) — Versatile weights

---

## Accessibility

- **Focus visible** on all interactive elements
- **Color contrast** WCAG AA minimum
- **Keyboard navigation** fully supported
- **Screen reader** labels on all components
- **Touch targets** minimum 44x44px

---

## File Structure

```
src/
├── app/
│   └── globals.css          # Design tokens + base styles
├── components/
│   └── ui/
│       ├── button.tsx       # Button component
│       ├── input.tsx        # Input component
│       ├── card.tsx         # Card component
│       └── badge.tsx        # Badge component
├── config/
│   └── constants.ts         # Layout tokens
├── types/
│   └── index.ts             # Type definitions
└── lib/
    └── utils.ts             # Utility functions
```

---

## Next Steps

### Phase 2B — Dashboard Layout
- Sidebar navigation
- Header with breadcrumbs
- Content area structure
- Mobile responsive layout

### Phase 3 — Features
- Authentication
- Data visualization
- User management
- Settings

---

*APNOS Design System v0.2.0 — Phase 2A Complete*
