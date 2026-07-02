// ════════════════════════════════════════════════════════════════
// TELEGRAM TYPES — Telegram Bot Service Types
// ════════════════════════════════════════════════════════════════

export interface TelegramConfig {
  botToken: string;
  chatId: string;
}

export interface TelegramMessage {
  chatId: string;
  text: string;
  parseMode?: "HTML" | "Markdown" | "MarkdownV2";
}

export interface TelegramAlert {
  severity: "info" | "warning" | "error" | "critical";
  title: string;
  message: string;
  details?: Record<string, unknown>;
}
