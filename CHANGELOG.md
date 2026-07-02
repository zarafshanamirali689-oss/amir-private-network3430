# Changelog

All notable changes to the Amir Private Network project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0-alpha] - 2026-06-29

### Phase 2C — Integration & Premium Polish

#### Fixed

**Type Cleanup**
- Removed stale `NavItem` interface from `types/index.ts` (superseded by `nav.config.ts`)
- Removed stale `SidebarProps` interface from `types/index.ts` (superseded by `sidebar.tsx`)
- Removed stale `HeaderProps` interface from `types/index.ts` (superseded by `header.tsx`)
- Layout types are now co-located with their components

#### Added

**Navigation Configuration**
- `src/config/nav.config.ts` — Centralized navigation definition
- Single source of truth for all navigation items
- Used by Sidebar and DashboardLayout

**Mock Data**
- `src/lib/mock-data.ts` — Centralized dashboard content
- Stats, activity, regions, network status, hero data
- Easy to replace with real API calls

**Lucide React Icons**
- Installed `lucide-react` for consistent icon system
- Updated Sidebar, Header, StatsCard, ActivityCard, HeroSection
- Replaced all inline SVG icons with Lucide components

#### Changed

**Sidebar (`sidebar.tsx`)**
- Uses `NavItem` type from `nav.config.ts`
- Uses Lucide icons (`LayoutDashboard`, `CreditCard`, etc.)
- Uses `PanelLeftClose` for collapse button
- Uses `X` for mobile close button

**Header (`header.tsx`)**
- Uses `Menu` icon for hamburger menu
- Uses `Search` icon for search
- Uses `ChevronRight` for breadcrumb separator

**DashboardLayout (`dashboard-layout.tsx`)**
- Imports `allNavItems` from `nav.config.ts`
- Removed inline navigation items
- Cleaner, more maintainable code

**Dashboard Page (`dashboard/page.tsx`)**
- Uses mock data from `lib/mock-data.ts`
- Uses Lucide icons for stats cards
- Uses shared `Button` component in HeroSection
- Cleaner, more DRY code

**HeroSection (`hero-section.tsx`)**
- Uses shared `Button` component
- Uses `ArrowRight` icon from Lucide
- Removed duplicated button styles

**StatsCard (`stats-card.tsx`)**
- Uses `TrendingUp` and `TrendingDown` icons
- Cleaner trend indicator implementation

**ActivityCard (`activity-card.tsx`)**
- Uses Lucide icons for type indicators
- Uses `EmptyState` component when no data
- Better empty state handling

**RootLayout (`layout.tsx`)**
- Wrapped with `ThemeProvider`
- Added `suppressHydrationWarning` for dark mode

#### Removed

**Dead Code**
- Removed `main-layout.tsx` (unused, replaced by `dashboard-layout.tsx`)
- Removed `MainLayout` export from layout index

#### Dependencies

- Added `lucide-react` for consistent icon system

---

## [0.3.0-alpha] - 2026-06-29

### Phase 2B — Dashboard Experience

#### Added

**Dashboard Layout**
- `DashboardLayout` — Complete dashboard shell with floating sidebar
- Asymmetrical composition for visual rhythm
- Smooth transitions between states

**Navigation (Sidebar)**
- Floating sidebar with glass effect
- Elegant active state with left indicator bar
- Premium hover effects
- Collapse/expand functionality
- Badge support for notifications
- Logo with gradient and glow

**Header**
- Large breathing space (h-20)
- Glass blur effect
- Breadcrumb navigation
- Search with keyboard shortcut (⌘K)
- Status indicator (Connected/Offline)
- Profile section with avatar

**Hero Section**
- Large title with display typography
- Elegant subtitle
- Badge for status
- Primary and secondary actions
- Background gradient orbs

**Dashboard Cards**
- `StatsCard` — Metric display with change indicators
- Soft glass effect
- Elegant shadows
- Large metric numbers
- Subtle hover animation
- Icon support

**Activity Card**
- Recent activity list
- Type indicators (success, warning, info, neutral)
- Timestamps
- View all link

**Empty State**
- Elegant illustration placeholder
- Helpful copy
- Action button
- Compact and default variants

**Skeleton Loaders**
- `StatsCardSkeleton` — Stats card loading state
- `ActivityCardSkeleton` — Activity card loading state
- `TableSkeleton` — Table loading state
- Shimmer animation

**Pages**
- `/dashboard` — Main dashboard view
- `/design-system` — Design system showcase

#### Improved

**Sidebar Component**
- Complete redesign with floating feel
- Glass effect background
- Rounded corners (2xl)
- Shadow for depth
- Active indicator bar
- Hover states with background

**Header Component**
- Increased height (h-20)
- Glass blur effect
- Search with expand on focus
- Keyboard shortcut display
- Profile section

#### Component Architecture

**New Dashboard Components**
- `hero-section.tsx` — Hero section component
- `stats-card.tsx` — Stats card component
- `activity-card.tsx` — Activity card component
- `empty-state.tsx` — Empty state component
- `skeleton.tsx` — Skeleton loader components

**New Layout Component**
- `dashboard-layout.tsx` — Complete dashboard shell

---

## [0.2.0-alpha] - 2026-06-29

### Phase 2A — Visual Identity System

#### Added

**Color System**
- Complete brand color palette (11 shades)
- Surface color system optimized for dark mode (12 shades)
- Semantic colors: success, warning, danger, info (11 shades each)
- CSS custom properties for runtime access

**Typography**
- Display scale (2xl to xs) for hero sections
- Heading scale (h1 to h6) for page sections
- Body scale (xl to xs) for content
- Caption scale (lg to xs) for labels and metadata
- Label scale (lg to xs) for buttons and inputs
- Metric scale (3xl to sm) for numbers and stats
- Mono scale for code and technical content
- Premium letter spacing and line heights

**Spacing System**
- 8px base grid for consistent rhythm
- Complete spacing scale from 0 to 24

**Border Radius**
- Consistent corner radius tokens
- 9 values from none to full

**Shadow System**
- Surface shadows (xs to 2xl)
- Glow shadows (xs to xl)
- Semantic glows (success, warning, danger, info)
- Inner shadows for depth

**Glass System**
- Glass, glass-subtle, glass-strong, glass-elevated
- Usage guidelines for when to use

**Glow System**
- 5 levels from subtle to highlight
- Rules for proper usage

**Motion System**
- Duration tokens (instant to slower)
- Easing tokens (default, in, out, spring)
- Complete animation library
- Keyframes for fade, scale, slide, spin, shimmer

**Component Enhancements**
- Button: Complete state system (hover, active, focus, disabled, loading)
- Input: Premium focus states, error states, label association
- Card: Composable sub-components (CardHeader, CardTitle, CardDescription, CardContent, CardFooter)
- Badge: Pulse animation for dot indicator

**Documentation**
- DESIGN_SYSTEM.md — Complete design system documentation
- Color palette reference
- Typography scale reference
- Component rules and guidelines
- Icon philosophy
- Accessibility guidelines

#### Improved

**Tailwind Config**
- Complete color system with semantic tokens
- Premium typography scale with letter spacing
- 8px grid spacing system
- Comprehensive shadow system
- Complete motion system with easing curves

**Global Styles**
- CSS custom properties for all design tokens
- Glass system utilities
- Skeleton loading states
- Divider variants
- Container utilities

**Types**
- Added SemanticColor type
- Added Design System types (SpacingToken, RadiusToken, ShadowToken, DurationToken)

---

## [0.1.0-alpha] - 2026-06-29

### Phase 1 - Foundation

#### Added

**Project Structure**
- Next.js 14 App Router setup with TypeScript
- Tailwind CSS configuration with extended design tokens
- Modular folder structure: `components/`, `hooks/`, `lib/`, `types/`, `config/`
- Barrel exports for clean imports

**Core Layout**
- `Sidebar` component with collapse/expand functionality
- `Header` component with breadcrumbs and actions
- `MainLayout` wrapper for desktop layout
- `MobileLayout` component with backdrop and focus management

**UI Components**
- `Button` component with 4 variants (primary, secondary, ghost, danger) and 5 sizes
- `Input` component with label association, icons, error states
- `Badge` component with semantic variants and dot indicator
- `Card` component with interactive mode

**Global Styles**
- CSS custom properties for design tokens
- Base reset and typography defaults
- Custom scrollbar styling
- Focus-visible styles for accessibility
- Glass effect utilities

**Design Tokens**
- Brand color palette (blue spectrum)
- Surface color system (dark mode optimized)
- Semantic colors: success, warning, danger, info
- Typography scale (2xs to 5xl)
- Shadow system (surface, glow variants)
- Animation timing (150-300ms)
- Z-index scale

**Hooks**
- `useTheme` - Theme management (dark/light/system)
- `useBreakpoint` - Responsive breakpoint detection
- `useSidebar` - Sidebar state management

**Utilities**
- `cn()` - Tailwind class merger with clsx
- `formatNumber()` - Locale-aware number formatting
- `formatBytes()` - Human-readable byte formatting
- `formatRelativeTime()` - Relative time display
- `debounce()` - Function debouncing
- `throttle()` - Function throttling
- `delay()` - Promise-based delay
- `clamp()` - Number clamping
- `generateId()` - Random ID generation

**Types**
- Component prop interfaces (ButtonProps, InputProps, BadgeProps, CardProps)
- Layout types (NavItem, SidebarProps, HeaderProps)
- Theme types (Theme, ThemeConfig)
- API types (ApiResponse, PaginatedResponse, PaginationParams)

**Configuration**
- Layout constants (sidebar width, header height)
- Animation constants
- Z-index scale
- Storage keys
- Route definitions

#### Improved (Phase 1.5 Polish)

**Critical Fixes**
- Fixed Theme type import from wrong module in use-theme.ts
- Removed duplicate Google Fonts loading (was loading twice)
- Removed unused useCallback import in use-breakpoint.ts

**Accessibility**
- Added htmlFor/id association for Input labels
- Added aria-invalid and aria-describedby for error states
- Added aria-label for sidebar collapse button
- Added aria-label="Breadcrumb" for breadcrumb navigation
- Added aria-hidden="true" for decorative SVG separators
- Added aria-busy for loading button state
- Added role="dialog" and aria-modal for mobile sidebar
- Added role="alert" for error messages

**Code Quality**
- Removed duplicate CSS component classes (btn, card, input, badge)
- Removed duplicate line-clamp utilities (Tailwind has built-in)
- Removed dead Tailwind config path (src/pages/)
- Updated page.tsx to use React Badge component instead of CSS class
- Cleaned up unused CSS custom properties

**TypeScript**
- Proper label-input association with useId hook
- Added aria attributes to component interfaces

### Known Issues

- No test files (planned for Phase 3)
- No environment configuration (planned for Phase 2)
- CSS custom properties defined but not referenced (kept for documentation)

---

## Roadmap

### [0.4.0] - Phase 3 - Features (Planned)
- Authentication system
- Data visualization
- User management
- Settings page
- Notifications system
- Test coverage

### [0.5.0] - Phase 4 - Polish (Planned)
- Performance optimization
- Advanced animations
- PWA support
- Internationalization
