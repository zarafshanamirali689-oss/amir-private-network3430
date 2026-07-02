"use client";

import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";

interface UserDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName?: string;
  loading?: boolean;
}

export function UserDeleteDialog({
  open,
  onClose,
  onConfirm,
  userName,
  loading = false,
}: UserDeleteDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete user"
      description={`Are you sure you want to delete ${userName || "this user"}? This action cannot be undone.`}
      confirmLabel="Delete"
      loading={loading}
      variant="danger"
    />
  );
}
