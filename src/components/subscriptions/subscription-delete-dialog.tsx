"use client";

import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";

interface SubscriptionDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  planName?: string;
  loading?: boolean;
}

export function SubscriptionDeleteDialog({
  open,
  onClose,
  onConfirm,
  planName,
  loading = false,
}: SubscriptionDeleteDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete subscription"
      description={`Are you sure you want to delete the "${planName || "Unknown"}" subscription? This action cannot be undone.`}
      confirmLabel="Delete"
      loading={loading}
      variant="danger"
    />
  );
}
