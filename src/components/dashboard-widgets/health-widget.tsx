"use client";

import { Card, Title, Text, Badge, Flex, ProgressBar } from "@tremor/react";
import { Activity, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import type { SystemHealth } from "@/server/analytics/types";

interface HealthWidgetProps {
  health: SystemHealth | null;
  loading?: boolean;
}

const statusConfig = {
  healthy: { color: "emerald", icon: CheckCircle, label: "Healthy" },
  degraded: { color: "yellow", icon: AlertTriangle, label: "Degraded" },
  down: { color: "red", icon: XCircle, label: "Down" },
};

export function HealthWidget({ health, loading }: HealthWidgetProps) {
  if (loading) {
    return (
      <Card className="bg-surface-100/80 border border-surface-300/40">
        <div className="animate-pulse space-y-3">
          <div className="h-5 w-32 bg-surface-200 rounded" />
          <div className="h-8 w-24 bg-surface-200 rounded" />
        </div>
      </Card>
    );
  }

  const config = health ? statusConfig[health.status] : statusConfig.down;
  const StatusIcon = config.icon;

  return (
    <Card className="bg-surface-100/80 border border-surface-300/40">
      <Flex justifyContent="between" alignItems="center">
        <Title className="text-h5 text-surface-950">System Health</Title>
        <Badge color={config.color as "emerald" | "yellow" | "red"}>
          <div className="flex items-center gap-1">
            <StatusIcon className="w-3 h-3" />
            <span>{config.label}</span>
          </div>
        </Badge>
      </Flex>

      <div className="mt-4 space-y-4">
        <div>
          <Flex justifyContent="between" className="mb-1">
            <Text className="text-body-sm text-surface-700">Uptime</Text>
            <Text className="text-label-md text-surface-950">{health?.uptime || 0}%</Text>
          </Flex>
          <ProgressBar value={health?.uptime || 0} color="emerald" />
        </div>

        <div>
          <Flex justifyContent="between" className="mb-1">
            <Text className="text-body-sm text-surface-700">Error Rate</Text>
            <Text className="text-label-md text-surface-950">{health?.errorRate || 0}</Text>
          </Flex>
          <ProgressBar value={Math.min(health?.errorRate || 0, 100)} color={health?.errorRate && health.errorRate > 5 ? "red" : "emerald"} />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Activity className="w-4 h-4 text-surface-600" />
          <Text className="text-caption-sm text-surface-600">
            {health?.activeNodes || 0} / {health?.totalNodes || 0} nodes online
          </Text>
        </div>
      </div>
    </Card>
  );
}
