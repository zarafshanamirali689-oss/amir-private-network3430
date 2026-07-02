// ════════════════════════════════════════════════════════════════
// TELEGRAM SERVICE — Bot API Integration
//
// Sends messages via Telegram Bot API.
// All operations async with retry logic.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import type { TelegramConfig, TelegramMessage, TelegramAlert } from "./types";

const log = createChildLogger("telegram:service");

let config: TelegramConfig | null = null;

const SEVERITY_EMOJI: Record<string, string> = {
  info: "ℹ️",
  warning: "⚠️",
  error: "❌",
  critical: "🚨",
};

async function sendRaw(message: TelegramMessage, retries = 3): Promise<boolean> {
  if (!config) {
    log.debug("Telegram not configured, skipping");
    return false;
  }

  const chatId = message.chatId || config.chatId;
  const url = `https://api.telegram.org/bot${config.botToken}/sendMessage`;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message.text,
          parse_mode: message.parseMode || "HTML",
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        log.warn({ attempt, error }, "Telegram API error");
        if (attempt < retries) await new Promise((r) => setTimeout(r, attempt * 1000));
        continue;
      }

      return true;
    } catch (err) {
      log.warn({ attempt, err }, "Telegram send failed");
      if (attempt < retries) await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }

  return false;
}

export const telegramService = {
  configure(botConfig: TelegramConfig): void {
    config = botConfig;
    log.info("Telegram service configured");
  },

  async sendMessage(text: string, chatId?: string): Promise<boolean> {
    log.info("Sending Telegram message");
    return sendRaw({ chatId: chatId || "", text });
  },

  async sendAlert(alert: TelegramAlert): Promise<boolean> {
    const emoji = SEVERITY_EMOJI[alert.severity] || "ℹ️";
    const text = [
      `${emoji} <b>${alert.title}</b>`,
      "",
      alert.message,
      "",
      alert.details ? `<pre>${JSON.stringify(alert.details, null, 2)}</pre>` : "",
      "",
      `<i>${new Date().toISOString()}</i>`,
    ]
      .filter(Boolean)
      .join("\n");

    log.info({ severity: alert.severity, title: alert.title }, "Sending Telegram alert");
    return sendRaw({ chatId: "", text });
  },

  async sendSystemNotification(title: string, message: string): Promise<boolean> {
    const text = [
      `🔔 <b>${title}</b>`,
      "",
      message,
      "",
      `<i>${new Date().toISOString()}</i>`,
    ].join("\n");

    return sendRaw({ chatId: "", text });
  },

  isConfigured(): boolean {
    return config !== null && !!config.botToken && !!config.chatId;
  },
};
