"use client";

import { useState, useCallback } from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { ErrorState } from "@/components/dashboard/error-state";
import { SubscriptionTable } from "@/components/subscriptions/subscription-table";
import { SubscriptionFormDialog } from "@/components/subscriptions/subscription-form-dialog";
import { SubscriptionDeleteDialog } from "@/components/subscriptions/subscription-delete-dialog";
import { Button } from "@/components/ui/button";
import { useSubscriptions } from "@/hooks/use-subscriptions";
import { api } from "@/lib/api";
import { Plus } from "lucide-react";
import type { SubscriptionItem, SubscriptionStatus } from "@/types";

export default function SubscriptionsPage() {
  const [statusFilter, setStatusFilter] = useState<SubscriptionStatus | "">("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<SubscriptionItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SubscriptionItem | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    data: subscriptions,
    loading,
    error,
    refetch,
  } = useSubscriptions({
    page: 1,
    pageSize: 50,
  });

  const filteredSubs = subscriptions?.filter(
    (sub) => !statusFilter || sub.status === statusFilter
  );

  const handleCreate = useCallback(() => {
    setEditingSub(null);
    setFormOpen(true);
  }, []);

  const handleEdit = useCallback((sub: SubscriptionItem) => {
    setEditingSub(sub);
    setFormOpen(true);
  }, []);

  const handleDelete = useCallback((sub: SubscriptionItem) => {
    setDeleteTarget(sub);
  }, []);

  const handleFormSubmit = useCallback(
    async (data: { userId: string; plan: string; startDate?: string; endDate?: string }) => {
      setSubmitting(true);
      try {
        if (editingSub) {
          await api.put(`/api/subscriptions/${editingSub.id}`, {
            plan: data.plan,
          });
        } else {
          await api.post("/api/subscriptions", data);
        }
        refetch();
      } finally {
        setSubmitting(false);
      }
    },
    [editingSub, refetch]
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setSubmitting(true);
    try {
      await api.delete(`/api/subscriptions/${deleteTarget.id}`);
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
          title="Subscriptions"
          subtitle="Manage subscription plans and billing"
        />
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        subtitle="Manage subscription plans and billing"
        actions={
          <Button icon={<Plus className="w-4 h-4" />} onClick={handleCreate}>
            Add Subscription
          </Button>
        }
      />

      {/* Status filter tabs */}
      <div className="flex items-center gap-2">
        {(["", "ACTIVE", "INACTIVE", "CANCELLED", "EXPIRED"] as const).map(
          (status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-caption-md font-medium transition-colors duration-200 ${
                statusFilter === status
                  ? "bg-brand-600/10 text-brand-400"
                  : "text-surface-600 hover:bg-surface-200/60 hover:text-surface-800"
              }`}
            >
              {status === "" ? "All" : status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          )
        )}
      </div>

      <SubscriptionTable
        data={filteredSubs || []}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <SubscriptionFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        subscription={editingSub}
        loading={submitting}
      />

      <SubscriptionDeleteDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        planName={deleteTarget?.plan}
        loading={submitting}
      />
    </div>
  );
}
