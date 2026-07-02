"use client";

import { useState, useCallback } from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { ErrorState } from "@/components/dashboard/error-state";
import { UserTable } from "@/components/users/user-table";
import { UserFormDialog } from "@/components/users/user-form-dialog";
import { UserDeleteDialog } from "@/components/users/user-delete-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUsers } from "@/hooks/use-users";
import { api } from "@/lib/api";
import { Plus, Search } from "lucide-react";
import type { UserListItem, Role } from "@/types";

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserListItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UserListItem | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { data: users, loading, error, refetch } = useUsers({
    search: search || undefined,
    page: 1,
    pageSize: 50,
  });

  const handleCreate = useCallback(() => {
    setEditingUser(null);
    setFormOpen(true);
  }, []);

  const handleEdit = useCallback((user: UserListItem) => {
    setEditingUser(user);
    setFormOpen(true);
  }, []);

  const handleDelete = useCallback((user: UserListItem) => {
    setDeleteTarget(user);
  }, []);

  const handleFormSubmit = useCallback(
    async (data: { name: string; email: string; password?: string; role: Role }) => {
      setSubmitting(true);
      try {
        if (editingUser) {
          await api.put(`/api/users/${editingUser.id}`, {
            name: data.name,
            email: data.email,
            role: data.role,
          });
        } else {
          await api.post("/api/users", data);
        }
        refetch();
      } finally {
        setSubmitting(false);
      }
    },
    [editingUser, refetch]
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setSubmitting(true);
    try {
      await api.delete(`/api/users/${deleteTarget.id}`);
      setDeleteTarget(null);
      refetch();
    } finally {
      setSubmitting(false);
    }
  }, [deleteTarget, refetch]);

  if (error) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Users"
          subtitle="Manage team members and their roles"
        />
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        subtitle="Manage team members and their roles"
        actions={
          <Button icon={<Plus className="w-4 h-4" />} onClick={handleCreate}>
            Add User
          </Button>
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

      <UserTable
        data={users || []}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <UserFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        user={editingUser}
        loading={submitting}
      />

      <UserDeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        userName={deleteTarget?.name || deleteTarget?.email || undefined}
        loading={submitting}
      />
    </div>
  );
}
