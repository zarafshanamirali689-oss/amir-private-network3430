"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/dashboard/data-table";
import { Pencil, Trash2 } from "lucide-react";
import type { UserListItem } from "@/types";

interface UserTableProps {
  data: UserListItem[];
  loading: boolean;
  onEdit: (user: UserListItem) => void;
  onDelete: (user: UserListItem) => void;
}

const roleVariant: Record<string, "success" | "info" | "warning" | "neutral" | "danger"> = {
  ADMIN: "danger",
  EDITOR: "info",
  VIEWER: "neutral",
};

const columns: Column<UserListItem>[] = [
  {
    key: "name",
    label: "User",
    render: (user) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-surface-300 to-surface-400 flex items-center justify-center shrink-0">
          <span className="text-surface-950 font-semibold text-sm">
            {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "?"}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-body-sm text-surface-900 font-medium truncate">
            {user.name || "Unnamed"}
          </p>
          <p className="text-caption-sm text-surface-600 truncate">{user.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "role",
    label: "Role",
    render: (user) => (
      <Badge variant={roleVariant[user.role] || "neutral"} size="sm">
        {user.role}
      </Badge>
    ),
  },
  {
    key: "createdAt",
    label: "Joined",
    render: (user) => (
      <span className="text-body-sm text-surface-700">
        {new Date(user.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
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

export function UserTable({ data, loading, onEdit, onDelete }: UserTableProps) {
  const columnsWithActions: Column<UserListItem>[] = columns.map((col) => {
    if (col.key === "actions") {
      return {
        ...col,
        render: (user) => (
          <div className="flex items-center justify-end gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(user);
              }}
              className="p-2 rounded-lg hover:bg-surface-200/60 transition-colors duration-200"
              aria-label="Edit user"
            >
              <Pencil className="w-4 h-4 text-surface-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(user);
              }}
              className="p-2 rounded-lg hover:bg-danger-500/10 transition-colors duration-200"
              aria-label="Delete user"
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
      emptyTitle="No users yet"
      emptyDescription="Create your first user to get started."
      keyExtractor={(user) => user.id}
    />
  );
}
