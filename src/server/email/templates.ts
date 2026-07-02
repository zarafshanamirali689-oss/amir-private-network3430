// ════════════════════════════════════════════════════════════════
// EMAIL TEMPLATES — HTML Email Templates
// ════════════════════════════════════════════════════════════════

import type { EmailTemplate, EmailTemplateData } from "./types";

function baseLayout(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background: white; }
    .header { background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 24px; }
    .content { padding: 32px; }
    .button { display: inline-block; padding: 12px 24px; background: #6366f1; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; }
    .footer { padding: 24px; text-align: center; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Amir Private Network</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} Amir Private Network
    </div>
  </div>
</body>
</html>`;
}

const templates: Record<EmailTemplate, (data: EmailTemplateData) => { subject: string; html: string }> = {
  welcome: (data) => ({
    subject: "Welcome to Amir Private Network",
    html: baseLayout(`
      <h2>Welcome${data.userName ? `, ${data.userName}` : ""}!</h2>
      <p>Your account has been created successfully.</p>
      <p>You can now access the dashboard and manage your VPN connections.</p>
      ${data.actionUrl ? `<p><a href="${data.actionUrl}" class="button">Go to Dashboard</a></p>` : ""}
    `),
  }),

  "subscription-expiry": (data) => ({
    subject: "Your subscription is expiring soon",
    html: baseLayout(`
      <h2>Subscription Expiring</h2>
      <p>Your <strong>${data.plan || "subscription"}</strong> will expire on <strong>${data.expiryDate || "soon"}</strong>.</p>
      <p>Please renew your subscription to maintain access.</p>
      ${data.actionUrl ? `<p><a href="${data.actionUrl}" class="button">Renew Now</a></p>` : ""}
    `),
  }),

  "password-reset": (data) => ({
    subject: "Password Reset Request",
    html: baseLayout(`
      <h2>Password Reset</h2>
      <p>You requested a password reset. Click the button below to set a new password.</p>
      <p>This link will expire in 1 hour.</p>
      ${data.actionUrl ? `<p><a href="${data.actionUrl}" class="button">Reset Password</a></p>` : ""}
    `),
  }),

  "server-alert": (data) => ({
    subject: "Server Alert",
    html: baseLayout(`
      <h2>Server Alert</h2>
      <p>${data.alertMessage || "A server issue has been detected."}</p>
      <p>Please check the dashboard for more details.</p>
    `),
  }),

  "system-notification": (data) => ({
    subject: "System Notification",
    html: baseLayout(`
      <h2>System Notification</h2>
      <p>${data.alertMessage || "You have a new notification."}</p>
      ${data.actionUrl ? `<p><a href="${data.actionUrl}" class="button">View Details</a></p>` : ""}
    `),
  }),
};

export function renderTemplate(template: EmailTemplate, data: EmailTemplateData): { subject: string; html: string } {
  return templates[template](data);
}
