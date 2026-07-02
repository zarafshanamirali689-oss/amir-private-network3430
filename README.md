# Amir Private Network

A premium private network dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Design Philosophy

**Beautiful. Precise. Effortless.**

Inspired by: Zera Software Studio, Apple, Vercel, Linear, Raycast, Stripe

Every component is designed to feel intentional, elegant, and production-ready. The result feels like software created by a professional SaaS company.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Package Manager:** npm

## Project Status

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 1 | ✅ Complete | Foundation & Architecture |
| Phase 2A | ✅ Complete | Visual Identity System |
| Phase 2B | ✅ Complete | Dashboard Experience |
| Phase 3 | 📋 Planned | Features & Functionality |
| Phase 4 | 📋 Planned | Polish & Optimization |

## Pages

- **`/`** — Landing page with system status
- **`/dashboard`** — Main dashboard view
- **`/design-system`** — Design system showcase

## Folder Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles + design tokens
│   ├── dashboard/
│   │   └── page.tsx        # Main dashboard
│   └── design-system/
│       └── page.tsx        # Design system showcase
│
├── components/
│   ├── ui/                 # Reusable UI primitives
│   │   ├── button.tsx      # Button with 4 variants, 5 sizes
│   │   ├── input.tsx       # Input with icons, labels, errors
│   │   ├── badge.tsx       # Status badges with dots
│   │   └── card.tsx        # Card with sub-components
│   │
│   ├── layout/             # Structural components
│   │   ├── sidebar.tsx     # Floating sidebar with glass effect
│   │   ├── header.tsx      # Premium header with search
│   │   ├── dashboard-layout.tsx # Complete dashboard shell
│   │   ├── main-layout.tsx # Desktop layout wrapper
│   │   └── mobile-layout.tsx # Mobile drawer
│   │
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── hero-section.tsx # Hero section component
│   │   ├── stats-card.tsx  # Stats card component
│   │   ├── activity-card.tsx # Activity card component
│   │   ├── empty-state.tsx # Empty state component
│   │   └── skeleton.tsx    # Skeleton loader components
│   │
│   └── providers/          # Context providers
│       └── theme-provider.tsx
│
├── hooks/                  # Custom React hooks
│   ├── use-theme.ts        # Theme management
│   ├── use-breakpoint.ts   # Responsive detection
│   └── use-sidebar.ts      # Sidebar state
│
├── lib/                    # Utilities
│   └── utils.ts            # cn(), formatBytes(), debounce(), etc.
│
├── types/                  # TypeScript types
│   └── index.ts            # Component props, API types
│
└── config/                 # Constants
    └── constants.ts        # Layout, animation, z-index, routes
```

## Design System

### Colors
- **Brand:** Electric blue spectrum (11 shades)
- **Surface:** Deep navy for dark mode (12 shades)
- **Success:** Emerald green (11 shades)
- **Warning:** Amber (11 shades)
- **Danger:** Red (11 shades)
- **Info:** Cyan (11 shades)

### Typography
- **Display:** Hero sections (72px - 24px)
- **Heading:** Page sections (28px - 14px)
- **Body:** Content areas (18px - 12px)
- **Caption:** Labels, metadata (13px - 10px)
- **Label:** Buttons, inputs (14px - 11px)
- **Metric:** Numbers, stats (48px - 16px)

### Spacing
8px base grid for consistent rhythm.

### Shadows
- Surface shadows (xs to 2xl)
- Glow shadows (xs to xl)
- Semantic glows (success, warning, danger, info)

### Glass System
- Glass, glass-subtle, glass-strong, glass-elevated

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Roadmap

### Phase 3 — Features
- Authentication system
- Data visualization
- User management
- Settings page
- Notifications system
- Test coverage

### Phase 4 — Polish
- Performance optimization
- Advanced animations
- PWA support
- Internationalization

## License

Private — Amir Private Network
