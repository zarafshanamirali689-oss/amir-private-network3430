// ════════════════════════════════════════════════════════════════
// EMAIL TYPES — Email Service Abstraction
// ════════════════════════════════════════════════════════════════

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface EmailConfig {
  host?: string;
  port?: number;
  secure?: boolean;
  auth?: { user: string; pass: string };
  from?: string;
}

export type EmailTemplate = "welcome" | "subscription-expiry" | "password-reset" | "server-alert" | "system-notification";

export interface EmailTemplateData {
  userName?: string;
  plan?: string;
  expiryDate?: string;
  alertMessage?: string;
  actionUrl?: string;
}
