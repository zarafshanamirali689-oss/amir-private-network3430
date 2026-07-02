"use client";

import { useSession } from "next-auth/react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { HeroSection } from "@/components/dashboard/hero-section";
import { Skeleton } from "@/components/dashboard/skeleton";
import { KpiCard } from "@/components/dashboard-widgets/kpi-card";
import { AreaChartWidget } from "@/components/dashboard-widgets/area-chart";
import { HealthWidget } from "@/components/dashboard-widgets/health-widget";
import { ActivityFeed } from "@/components/dashboard-widgets/activity-feed";
import { useAnalytics, useSystemHealth } from "@/hooks/use-analytics";
import { useVpnStats } from "@/hooks/use-vpn-stats";

export default function DashboardPage() {
  const { data: session, status: sessionStatus } = useSession();
  const { data: analytics, loading: analyticsLoading } = useAnalytics();
  const { health, loading: healthLoading } = useSystemHealth();
  const { stats: vpnStats, loading: vpnLoading } = useVpnStats();

  const isLoaded = sessionStatus === "authenticated";
  const userName = isLoaded ? (session?.user?.name?.split(" ")[0] || "there") : "there";

  // Safe accessors
  const kpis = analytics?.kpis ?? [];
  const charts = analytics?.charts ?? [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <HeroSection
          title={`Welcome back, ${userName}`}
          subtitle="Your private network is running smoothly. Here's what's happening today."
          badge={{
            label: health?.status === "healthy" ? "All systems operational" : "Checking status...",
            variant: health?.status === "healthy" ? "success" : "info",
          }}
          primaryAction={{
            label: "Manage Network",
            href: "/vpn",
          }}
        />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsLoading ? (
            <>
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
            </>
          ) : (
            kpis.slice(0, 4).map((kpi) => (
              <KpiCard
                key={kpi.id}
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                trend={kpi.trend}
                icon={kpi.icon}
              />
            ))
          )}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {analyticsLoading ? (
            <>
              <Skeleton className="h-64 rounded-2xl" />
              <Skeleton className="h-64 rounded-2xl" />
            </>
          ) : (
            charts.slice(0, 2).map((chart) => (
              <AreaChartWidget
                key={chart.id}
                title={chart.title}
                data={chart.data}
              />
            ))
          )}
        </div>

        {/* Health + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <HealthWidget health={health} loading={healthLoading} />
          </div>
          <div className="lg:col-span-2">
            <ActivityFeed activities={[]} />
          </div>
        </div>

        {/* VPN Stats */}
        {!vpnLoading && vpnStats && (
          <div className="bg-surface-100/80 backdrop-blur-sm border border-surface-300/40 rounded-2xl p-6">
            <h3 className="text-h5 text-surface-950 mb-4">VPN Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-metric-xl text-surface-950">{vpnStats.nodes}</p>
                <p className="text-caption-sm text-surface-600">Nodes</p>
              </div>
              <div className="text-center">
                <p className="text-metric-xl text-surface-950">{vpnStats.onlineUsers}</p>
                <p className="text-caption-sm text-surface-600">Online Users</p>
              </div>
              <div className="text-center">
                <p className="text-metric-xl text-surface-950">{vpnStats.totalUsers}</p>
                <p className="text-caption-sm text-surface-600">Total Users</p>
              </div>
              <div className="text-center">
                <p className="text-metric-xl text-surface-950">
                  {(vpnStats.totalTraffic / 1073741824).toFixed(1)} GB
                </p>
                <p className="text-caption-sm text-surface-600">Traffic</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
