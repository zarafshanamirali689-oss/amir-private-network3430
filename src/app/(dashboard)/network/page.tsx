"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { ErrorState } from "@/components/dashboard/error-state";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Skeleton } from "@/components/dashboard/skeleton";
import { useNetwork } from "@/hooks/use-network";
import { Globe, Users, Activity, Wifi } from "lucide-react";

const regions = [
  { name: "North America", status: "active" as const, users: 423 },
  { name: "Europe", status: "active" as const, users: 312 },
  { name: "Asia Pacific", status: "active" as const, users: 198 },
  { name: "South America", status: "idle" as const, users: 85 },
];

export default function NetworkPage() {
  const { data: network, loading, error, refetch } = useNetwork();

  if (error) {
    return (
      <div className="space-y-8">
        <PageHeader title="Network" subtitle="Network status and monitoring" />
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Network"
        subtitle="Network status and monitoring"
      />

      {/* Status cards */}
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
            <StatsCard
              title="Status"
              value={network?.status === "operational" ? "Operational" : "Unknown"}
              icon={<Activity className="w-5 h-5" />}
              description="Current network status"
            />
            <StatsCard
              title="Total Users"
              value={network?.totalUsers ?? 0}
              icon={<Users className="w-5 h-5" />}
              description="Connected users"
            />
            <StatsCard
              title="Active Subscriptions"
              value={network?.activeSubscriptions ?? 0}
              icon={<Globe className="w-5 h-5" />}
              description="Active plans"
            />
            <StatsCard
              title="Uptime"
              value="99.9%"
              icon={<Wifi className="w-5 h-5" />}
              description="Last 30 days"
            />
          </>
        )}
      </div>

      {/* Regions */}
      <div className="bg-surface-100/80 backdrop-blur-sm border border-surface-300/40 rounded-2xl p-6 shadow-sm">
        <h3 className="text-h5 text-surface-950 mb-4">Active Regions</h3>
        <div className="space-y-3">
          {regions.map((region) => (
            <div
              key={region.name}
              className="flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    region.status === "active"
                      ? "bg-success-400"
                      : "bg-surface-500"
                  }`}
                />
                <span className="text-body-sm text-surface-800">
                  {region.name}
                </span>
              </div>
              <span className="text-caption-sm text-surface-600">
                {region.users} users
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
