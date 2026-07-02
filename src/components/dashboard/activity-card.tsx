"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { CheckCircle, AlertTriangle, Info, Circle } from "lucide-react";
import { EmptyState } from "./empty-state";

/* ════════════════════════════════════════════════════════════════
   ACTIVITY CARD — Recent Activity Display
   
   Clean list. Elegant hover. Subtle animations.
   Empty state when no data.
   ════════════════════════════════════════════════════════════════ */

interface Activity {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  type: "success" | "warning" | "info" | "neutral";
}

interface ActivityCardProps {
  title: string;
  activities: Activity[];
  viewAllHref?: string;
  className?: string;
}

const typeIcons = {
  success: CheckCircle,
  warning: AlertTriangle,
  info: Info,
  neutral: Circle,
};

const typeColors = {
  success: "text-success-400",
  warning: "text-warning-400",
  info: "text-info-400",
  neutral: "text-surface-500",
};

const typeBgColors = {
  success: "bg-success-500/15",
  warning: "bg-warning-500/15",
  info: "bg-info-500/15",
  neutral: "bg-surface-300/50",
};

export function ActivityCard({
  title,
  activities,
  viewAllHref,
  className,
}: ActivityCardProps) {
  const isEmpty = activities.length === 0;

  return (
    <div
      className={cn(
        // Base
        "bg-surface-100/80 backdrop-blur-sm",
        "border border-surface-300/40",
        "rounded-2xl",
        // Shadow
        "shadow-sm",
        className
      )}
    >
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-surface-300/30">
        <h3 className="text-h5 text-surface-950">{title}</h3>
        {viewAllHref && !isEmpty && (
          <Link
            href={viewAllHref}
            className="text-caption-md text-brand-400 hover:text-brand-300 transition-colors duration-200"
          >
            View all
          </Link>
        )}
      </div>

      {/* ── Activity List or Empty State ──────────────────────── */}
      {isEmpty ? (
        <EmptyState
          title="No activity yet"
          description="Activity will appear here when there's something to show."
          variant="compact"
        />
      ) : (
        <div className="divide-y divide-surface-300/30">
          {activities.map((activity) => {
            const Icon = typeIcons[activity.type];
            return (
              <div
                key={activity.id}
                className={cn(
                  "flex items-start gap-4 px-6 py-4",
                  "hover:bg-surface-200/30 transition-colors duration-200",
                  "group"
                )}
              >
                {/* Type indicator */}
                <div className="mt-0.5">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      typeBgColors[activity.type]
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4",
                        typeColors[activity.type]
                      )}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-body-sm text-surface-900 font-medium truncate">
                    {activity.title}
                  </p>
                  {activity.description && (
                    <p className="text-caption-md text-surface-600 mt-0.5 truncate">
                      {activity.description}
                    </p>
                  )}
                </div>

                {/* Timestamp */}
                <span className="text-caption-sm text-surface-500 whitespace-nowrap">
                  {activity.timestamp}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
