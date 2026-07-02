export interface SettingsMap {
  general: {
    appName: string;
    appLogo: string;
    maintenanceMode: boolean;
  };
  notification: {
    emailEnabled: boolean;
    emailSmtpHost: string;
    emailSmtpPort: number;
    emailSmtpUser: string;
    emailSmtpPass: string;
    telegramBotToken: string;
    telegramChatId: string;
  };
  security: {
    rateLimitMax: number;
    rateLimitWindow: number;
    sessionTimeout: number;
  };
  features: {
    vpnIntegration: boolean;
    analytics: boolean;
    auditLog: boolean;
    notifications: boolean;
  };
  vpn: {
    provider: "marzban" | "hiddify" | "3x-ui" | "xray";
    marzbanApiUrl: string;
    marzbanApiToken: string;
    marzbanTimeout: number;
    marzbanRetryAttempts: number;
  };
}

export type SettingsCategory = keyof SettingsMap;

export const DEFAULT_SETTINGS: SettingsMap = {
  general: {
    appName: "Amir Private Network",
    appLogo: "",
    maintenanceMode: false,
  },
  notification: {
    emailEnabled: false,
    emailSmtpHost: "",
    emailSmtpPort: 587,
    emailSmtpUser: "",
    emailSmtpPass: "",
    telegramBotToken: "",
    telegramChatId: "",
  },
  security: {
    rateLimitMax: 100,
    rateLimitWindow: 60,
    sessionTimeout: 30,
  },
  features: {
    vpnIntegration: false,
    analytics: true,
    auditLog: true,
    notifications: true,
  },
  vpn: {
    provider: "marzban",
    marzbanApiUrl: "",
    marzbanApiToken: "",
    marzbanTimeout: 10000,
    marzbanRetryAttempts: 3,
  },
};
