"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/dashboard/page-header";
import { ErrorState } from "@/components/dashboard/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { User } from "lucide-react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [name, setName] = useState(() => session?.user?.name || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (status === "loading") {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <PageHeader title="Profile" subtitle="Manage your account settings" />
          <div className="h-64 bg-surface-100/80 rounded-2xl animate-pulse" />
        </div>
      </DashboardLayout>
    );
  }

  if (!session?.user) {
    return (
      <DashboardLayout>
        <ErrorState message="You must be logged in to view your profile." />
      </DashboardLayout>
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      await api.put(`/api/users/${session!.user.id}`, { name });
      setMessage({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to update profile",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageHeader
          title="Profile"
          subtitle="Manage your account settings"
        />

        <div className="max-w-lg">
          {/* Avatar */}
          <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-h4 text-surface-950">
                  {session.user.name || "Unnamed"}
                </p>
                <p className="text-body-sm text-surface-700">
                  {session.user.email}
                </p>
                <p className="text-caption-sm text-surface-600 mt-0.5">
                  Role: {session.user.role}
                </p>
              </div>
            </div>
          </div>

          {/* Edit form */}
          <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6 shadow-sm">
            <h3 className="text-h5 text-surface-950 mb-4">Edit Profile</h3>
            <form onSubmit={handleSave} className="space-y-4">
              {message && (
                <div
                  className={`p-3 rounded-lg text-body-sm ${
                    message.type === "success"
                      ? "bg-success-500/10 text-success-400"
                      : "bg-danger-500/10 text-danger-400"
                  }`}
                >
                  {message.text}
                </div>
              )}
              <Input
                label="Name"
                placeholder="Your name"
                value={name}
                onChange={setName}
              />
              <Input
                label="Username"
                value={(session.user as { username?: string }).username || ""}
                disabled
                helperText="Username cannot be changed"
              />
              <div className="pt-2">
                <Button type="submit" loading={saving}>
                  Save changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
