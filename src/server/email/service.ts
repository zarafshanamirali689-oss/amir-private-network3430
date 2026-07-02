// ════════════════════════════════════════════════════════════════
// EMAIL SERVICE — Abstraction Layer
//
// Supports Nodemailer. Designed for easy swap to Resend later.
// All operations async with retry logic.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import type { EmailMessage, EmailConfig, EmailTemplate, EmailTemplateData } from "./types";
import { renderTemplate } from "./templates";

const log = createChildLogger("email:service");

interface Transporter {
  sendMail(options: { from: string; to: string; subject: string; html: string; text?: string }): Promise<{ messageId: string }>;
}

let transporter: Transporter | null = null;

async function getTransporter(): Promise<Transporter> {
  if (transporter) return transporter;

  try {
    // Dynamic import to avoid loading nodemailer unless needed
    const nodemailer = await import("nodemailer");
    const config: EmailConfig = {
      host: process.env.SMTP_HOST || "localhost",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || "" }
        : undefined,
    };

    transporter = nodemailer.createTransport(config);
    log.info("Email transporter initialized");
    return transporter;
  } catch (err) {
    log.warn({ err }, "Failed to initialize email transporter");
    throw err;
  }
}

async function sendWithRetry(
  message: EmailMessage,
  retries = 3
): Promise<{ messageId: string }> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const transport = await getTransporter();
      const result = await transport.sendMail({
        from: process.env.SMTP_FROM || "noreply@apnos.local",
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
      });
      return result;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      log.warn({ attempt, err: lastError.message }, "Email send failed, retrying");
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, attempt * 1000));
      }
    }
  }

  throw lastError || new Error("Email send failed after retries");
}

export const emailService = {
  async send(message: EmailMessage): Promise<{ messageId: string }> {
    log.info({ to: message.to, subject: message.subject }, "Sending email");
    const result = await sendWithRetry(message);
    log.info({ messageId: result.messageId }, "Email sent successfully");
    return result;
  },

  async sendTemplate(
    to: string,
    template: EmailTemplate,
    data: EmailTemplateData
  ): Promise<{ messageId: string }> {
    const rendered = renderTemplate(template, data);
    return this.send({ to, subject: rendered.subject, html: rendered.html });
  },

  async isConfigured(): Promise<boolean> {
    try {
      await getTransporter();
      return true;
    } catch {
      return false;
    }
  },
};
