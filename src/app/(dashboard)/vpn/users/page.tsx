"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/dashboard/skeleton";
import { Plus, Search, RefreshCw } from "lucide-react";
import type { VpnRemoteUser } from "@/server/vpn/types";

export default function VpnUsersPage() {
  const [users, setUsers] = useState<VpnRemoteUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/vpn/users");
      if (response.ok) {
        const result = await response.json();
        setUsers(result.data || []);
      }
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<VpnRemoteUser>[] = [
    {
      key: "username",
      label: "Username",
      render: (user) => (
        <span className="text-body-sm text-surface-900 font-medium">{user.username}</span>
      ),
    },
    {
      key: "email",
      label: "Email",
      render: (user) => (
        <span className="text-body-sm text-surface-700">{user.email || "—"}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (user) => (
        <Badge
          variant={user.status === "active" ? "success" : user.status === "disabled" ? "warning" : "neutral"}
          size="sm"
        >
          {user.status}
        </Badge>
      ),
    },
    {
      key: "trafficUsed",
      label: "Traffic",
      render: (user) => (
        <span className="text-body-sm text-surface-700">
          {(user.trafficUsed / 1073741824).toFixed(2)} GB
        </span>
      ),
    },
    {
      key: "expireAt",
      label: "Expires",
      render: (user) => (
        <span className="text-body-sm text-surface-700">
          {user.expireAt ? new Date(user.expireAt).toLocaleDateString() : "Never"}
        </span>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="VPN Users"
          subtitle="Manage VPN user accounts"
          actions={
            <div className="flex gap-2">
              <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={fetchUsers}>
                Refresh
              </Button>
              <Button icon={<Plus className="w-4 h-4" />}>
                Add User
              </Button>
            </div>
          }
        />

        <div className="max-w-sm">
          <Input
            placeholder="Search users..."
            value={search}
            onChange={setSearch}
            icon={<Search className="w-4 h-4" />}
          />
        </div>

        {loading ? (
          <Skeleton className="h-64 rounded-2xl" />
        ) : (
          <DataTable
            columns={columns}
            data={filteredUsers}
            loading={loading}
            emptyTitle="No VPN users"
            emptyDescription="Create your first VPN user to get started."
            keyExtractor={(user) => user.identifier}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
