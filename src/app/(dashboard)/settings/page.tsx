"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/dashboard/skeleton";
import { Server, Mail, MessageSquare, Shield } from "lucide-react";
import type { SettingsMap } from "@/server/settings/types";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Partial<SettingsMap> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((result) => setSettings(result.data))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (category: string, data: Record<string, unknown>) => {
    setSaving(true);
    setMessage(null);
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, data }),
      });
      if (response.ok) {
        setMessage({ type: "success", text: "Settings saved successfully" });
      } else {
        setMessage({ type: "error", text: "Failed to save settings" });
      }
    } catch {
      setMessage({ type: "error", text: "Failed to save settings" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <PageHeader title="Settings" subtitle="Configure your application" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageHeader title="Settings" subtitle="Configure your application" />

        {message && (
          <div className={`p-4 rounded-lg ${message.type === "success" ? "bg-success-500/10 text-success-400" : "bg-danger-500/10 text-danger-400"}`}>
            {message.text}
          </div>
        )}

        {/* VPN Provider Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              VPN Provider
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Provider"
                value={settings?.vpn?.provider || "marzban"}
                disabled
              />
              <Input
                label="API URL"
                value={settings?.vpn?.marzbanApiUrl || ""}
                placeholder="http://your-server:8000"
                onChange={(v) => setSettings((prev) => ({ ...prev, vpn: { ...prev?.vpn, marzbanApiUrl: v } as SettingsMap["vpn"] }))}
              />
              <Input
                label="API Token"
                type="password"
                value={settings?.vpn?.marzbanApiToken || ""}
                placeholder="Enter API token"
                onChange={(v) => setSettings((prev) => ({ ...prev, vpn: { ...prev?.vpn, marzbanApiToken: v } as SettingsMap["vpn"] }))}
              />
              <Input
                label="Timeout (ms)"
                type="number"
                value={String(settings?.vpn?.marzbanTimeout || 10000)}
                onChange={(v) => setSettings((prev) => ({ ...prev, vpn: { ...prev?.vpn, marzbanTimeout: parseInt(v) || 10000 } as SettingsMap["vpn"] }))}
              />
            </div>
            <Button onClick={() => handleSave("vpn", settings?.vpn || {})} loading={saving}>
              Save VPN Settings
            </Button>
          </CardContent>
        </Card>

        {/* Email Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Email Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="SMTP Host"
                value={settings?.notification?.emailSmtpHost || ""}
                placeholder="smtp.example.com"
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, emailSmtpHost: v } as SettingsMap["notification"] }))}
              />
              <Input
                label="SMTP Port"
                type="number"
                value={String(settings?.notification?.emailSmtpPort || 587)}
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, emailSmtpPort: parseInt(v) || 587 } as SettingsMap["notification"] }))}
              />
              <Input
                label="SMTP User"
                value={settings?.notification?.emailSmtpUser || ""}
                placeholder="user@example.com"
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, emailSmtpUser: v } as SettingsMap["notification"] }))}
              />
              <Input
                label="SMTP Password"
                type="password"
                value={settings?.notification?.emailSmtpPass || ""}
                placeholder="••••••••"
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, emailSmtpPass: v } as SettingsMap["notification"] }))}
              />
            </div>
            <Button onClick={() => handleSave("notification", settings?.notification || {})} loading={saving}>
              Save Email Settings
            </Button>
          </CardContent>
        </Card>

        {/* Telegram Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Telegram Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Bot Token"
                type="password"
                value={settings?.notification?.telegramBotToken || ""}
                placeholder="Enter bot token"
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, telegramBotToken: v } as SettingsMap["notification"] }))}
              />
              <Input
                label="Chat ID"
                value={settings?.notification?.telegramChatId || ""}
                placeholder="Enter chat ID"
                onChange={(v) => setSettings((prev) => ({ ...prev, notification: { ...prev?.notification, telegramChatId: v } as SettingsMap["notification"] }))}
              />
            </div>
            <Button onClick={() => handleSave("notification", settings?.notification || {})} loading={saving}>
              Save Telegram Settings
            </Button>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Rate Limit Max"
                type="number"
                value={String(settings?.security?.rateLimitMax || 100)}
                onChange={(v) => setSettings((prev) => ({ ...prev, security: { ...prev?.security, rateLimitMax: parseInt(v) || 100 } as SettingsMap["security"] }))}
              />
              <Input
                label="Session Timeout (min)"
                type="number"
                value={String(settings?.security?.sessionTimeout || 30)}
                onChange={(v) => setSettings((prev) => ({ ...prev, security: { ...prev?.security, sessionTimeout: parseInt(v) || 30 } as SettingsMap["security"] }))}
              />
            </div>
            <Button onClick={() => handleSave("security", settings?.security || {})} loading={saving}>
              Save Security Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
