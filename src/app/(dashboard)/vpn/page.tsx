"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/dashboard/page-header";
import { useVpnStats } from "@/hooks/use-vpn-stats";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Skeleton } from "@/components/dashboard/skeleton";
import { Users, Globe, Activity, Wifi } from "lucide-react";
import Link from "next/link";

export default function VpnPage() {
  const { stats, loading } = useVpnStats();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageHeader
          title="VPN Management"
          subtitle="Manage VPN servers, users, and connections"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading ? (
            <>
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
            </>
          ) : (
            <>
              <Link href="/vpn/nodes">
                <StatsCard
                  title="VPN Nodes"
                  value={stats?.nodes ?? 0}
                  icon={<Globe className="w-5 h-5" />}
                  description="Active servers"
                />
              </Link>
              <Link href="/vpn/users">
                <StatsCard
                  title="VPN Users"
                  value={stats?.totalUsers ?? 0}
                  icon={<Users className="w-5 h-5" />}
                  description="Total provisioned"
                />
              </Link>
              <StatsCard
                title="Online Now"
                value={stats?.onlineUsers ?? 0}
                icon={<Wifi className="w-5 h-5" />}
                description="Currently connected"
              />
              <StatsCard
                title="Total Traffic"
                value={`${((stats?.totalTraffic ?? 0) / 1073741824).toFixed(1)} GB`}
                icon={<Activity className="w-5 h-5" />}
                description="All time"
              />
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/vpn/users" className="block">
            <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6 hover:border-brand-500/50 transition-colors">
              <h3 className="text-h5 text-surface-950 mb-2">User Management</h3>
              <p className="text-body-sm text-surface-700">Create, suspend, and manage VPN users</p>
            </div>
          </Link>
          <Link href="/vpn/nodes" className="block">
            <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6 hover:border-brand-500/50 transition-colors">
              <h3 className="text-h5 text-surface-950 mb-2">Node Status</h3>
              <p className="text-body-sm text-surface-700">Monitor server health and performance</p>
            </div>
          </Link>
          <Link href="/settings" className="block">
            <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6 hover:border-brand-500/50 transition-colors">
              <h3 className="text-h5 text-surface-950 mb-2">Provider Settings</h3>
              <p className="text-body-sm text-surface-700">Configure VPN provider connection</p>
            </div>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
