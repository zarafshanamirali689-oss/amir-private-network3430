"use client";

import { Card, Title } from "@tremor/react";
import { CheckCircle, AlertTriangle, Info } from "lucide-react";

interface ActivityItem {
  id: string;
  type: string;
  title: string;
  description?: string;
  timestamp: Date;
  severity: "info" | "warning" | "error" | "success";
}

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const severityConfig = {
  info: { color: "blue", icon: Info },
  warning: { color: "yellow", icon: AlertTriangle },
  error: { color: "red", icon: AlertTriangle },
  success: { color: "emerald", icon: CheckCircle },
};

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="bg-surface-100/80 border border-surface-300/40">
      <Title className="text-h5 text-surface-950">Recent Activity</Title>
      <div className="mt-4 space-y-3">
        {activities.length === 0 ? (
          <p className="text-body-sm text-surface-600 text-center py-4">No recent activity</p>
        ) : (
          activities.slice(0, 10).map((item) => {
            const config = severityConfig[item.severity];
            const Icon = config.icon;
            return (
              <div key={item.id} className="flex items-center gap-3 py-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${config.color}-500/15`}>
                  <Icon className={`w-4 h-4 text-${config.color}-400`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-body-sm text-surface-900 font-medium truncate">{item.title}</p>
                  {item.description && (
                    <p className="text-caption-sm text-surface-600 truncate">{item.description}</p>
                  )}
                </div>
                <span className="text-caption-sm text-surface-500 whitespace-nowrap">
                  {formatTimeAgo(item.timestamp)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
