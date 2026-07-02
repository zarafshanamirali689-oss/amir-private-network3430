// ════════════════════════════════════════════════════════════════
// COMMON TYPES — Visual Identity System
// ════════════════════════════════════════════════════════════════

export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "primary" | "secondary" | "ghost" | "danger";
export type Status = "idle" | "loading" | "success" | "error";
export type SemanticColor = "success" | "warning" | "danger" | "info" | "neutral";

// ════════════════════════════════════════════════════════════════
// COMPONENT PROPS — Base Interfaces
// ════════════════════════════════════════════════════════════════

export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseProps {
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export interface InputProps extends BaseProps {
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export interface BadgeProps extends BaseProps {
  variant?: SemanticColor;
  size?: Size;
  dot?: boolean;
}

export interface CardProps extends BaseProps {
  interactive?: boolean;
  padding?: Size;
  onClick?: () => void;
}

// ════════════════════════════════════════════════════════════════
// THEME TYPES — Dark-First System
// ════════════════════════════════════════════════════════════════

export type Theme = "dark" | "light" | "system";

export interface ThemeConfig {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// ════════════════════════════════════════════════════════════════
// API TYPES — Data Layer
// ════════════════════════════════════════════════════════════════

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

// ════════════════════════════════════════════════════════════════
// AUTH TYPES — Authentication & Authorization
// ════════════════════════════════════════════════════════════════

export type Role = "ADMIN" | "EDITOR" | "VIEWER";

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  image: string | null;
}

export interface AuthSession {
  user: AuthUser;
  expires: string;
}

// ════════════════════════════════════════════════════════════════
// API ERROR TYPES — Error Responses
// ════════════════════════════════════════════════════════════════

export interface ApiError {
  data: null;
  success: false;
  error: string;
  code: string;
  details?: Array<{ path: string; message: string }>;
}

// ════════════════════════════════════════════════════════════════
// USER TYPES — User Management
// ════════════════════════════════════════════════════════════════

export interface UserListItem {
  id: string;
  username: string;
  email: string | null;
  name: string | null;
  role: Role;
  createdAt: string;
}

// ════════════════════════════════════════════════════════════════
// SUBSCRIPTION TYPES — Subscription Management
// ════════════════════════════════════════════════════════════════

export type SubscriptionStatus = "ACTIVE" | "INACTIVE" | "CANCELLED" | "EXPIRED";

export interface SubscriptionItem {
  id: string;
  userId: string;
  plan: string;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string | null;
}

// ════════════════════════════════════════════════════════════════
// DESIGN SYSTEM TYPES — Token References
// ════════════════════════════════════════════════════════════════

export type SpacingToken = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24;
export type RadiusToken = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
export type ShadowToken = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type DurationToken = "instant" | "fast" | "normal" | "slow" | "slower";
