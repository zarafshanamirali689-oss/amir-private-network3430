"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { Pencil, Trash2 } from "lucide-react";
import type { SubscriptionItem, SubscriptionStatus } from "@/types";

interface SubscriptionTableProps {
  data: SubscriptionItem[];
  loading: boolean;
  onEdit: (sub: SubscriptionItem) => void;
  onDelete: (sub: SubscriptionItem) => void;
}

const statusVariant: Record<SubscriptionStatus, "success" | "warning" | "info" | "neutral" | "danger"> = {
  ACTIVE: "success",
  INACTIVE: "neutral",
  CANCELLED: "danger",
  EXPIRED: "warning",
};

const columns: Column<SubscriptionItem>[] = [
  {
    key: "plan",
    label: "Plan",
    render: (sub) => (
      <span className="text-body-sm text-surface-900 font-medium">
        {sub.plan}
      </span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (sub) => (
      <Badge variant={statusVariant[sub.status]} size="sm">
        {sub.status}
      </Badge>
    ),
  },
  {
    key: "startDate",
    label: "Start Date",
    render: (sub) => (
      <span className="text-body-sm text-surface-700">
        {new Date(sub.startDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </span>
    ),
  },
  {
    key: "endDate",
    label: "End Date",
    render: (sub) => (
      <span className="text-body-sm text-surface-700">
        {sub.endDate
          ? new Date(sub.endDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "—"}
      </span>
    ),
  },
  {
    key: "actions",
    label: "",
    className: "w-24",
    render: () => null,
  },
];

export function SubscriptionTable({
  data,
  loading,
  onEdit,
  onDelete,
}: SubscriptionTableProps) {
  const columnsWithActions: Column<SubscriptionItem>[] = columns.map((col) => {
    if (col.key === "actions") {
      return {
        ...col,
        render: (sub) => (
          <div className="flex items-center justify-end gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(sub);
              }}
              className="p-2 rounded-lg hover:bg-surface-200/60 transition-colors duration-200"
              aria-label="Edit subscription"
            >
              <Pencil className="w-4 h-4 text-surface-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(sub);
              }}
              className="p-2 rounded-lg hover:bg-danger-500/10 transition-colors duration-200"
              aria-label="Delete subscription"
            >
              <Trash2 className="w-4 h-4 text-danger-400" />
            </button>
          </div>
        ),
      };
    }
    return col;
  });

  return (
    <DataTable
      columns={columnsWithActions}
      data={data}
      loading={loading}
      emptyTitle="No subscriptions"
      emptyDescription="Create your first subscription to get started."
      keyExtractor={(sub) => sub.id}
    />
  );
}
