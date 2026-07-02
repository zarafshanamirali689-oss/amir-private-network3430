"use client";

import { useState, useEffect } from "react";
import { ModalDialog } from "@/components/dashboard/modal-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { SubscriptionItem } from "@/types";

interface SubscriptionFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    userId: string;
    plan: string;
    startDate?: string;
    endDate?: string;
  }) => Promise<void>;
  subscription?: SubscriptionItem | null;
  loading?: boolean;
}

export function SubscriptionFormDialog({
  open,
  onClose,
  onSubmit,
  subscription,
  loading = false,
}: SubscriptionFormDialogProps) {
  const [userId, setUserId] = useState("");
  const [plan, setPlan] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  const isEditing = !!subscription;

  useEffect(() => {
    if (open) {
      if (subscription) {
        setUserId(subscription.userId);
        setPlan(subscription.plan);
        setStartDate(subscription.startDate.split("T")[0]);
        setEndDate(subscription.endDate ? subscription.endDate.split("T")[0] : "");
      } else {
        setUserId("");
        setPlan("");
        setStartDate(new Date().toISOString().split("T")[0]);
        setEndDate("");
      }
      setError("");
    }
  }, [open, subscription]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!userId.trim()) {
      setError("User ID is required");
      return;
    }
    if (!plan.trim()) {
      setError("Plan name is required");
      return;
    }

    try {
      await onSubmit({
        userId: userId.trim(),
        plan: plan.trim(),
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    }
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit Subscription" : "Create Subscription"}
      description={isEditing ? "Update subscription details" : "Add a new subscription"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-danger-500/10 text-danger-400 text-body-sm">
            {error}
          </div>
        )}
        {!isEditing && (
          <Input
            label="User ID"
            placeholder="Enter user ID"
            value={userId}
            onChange={setUserId}
          />
        )}
        <Input
          label="Plan"
          placeholder="e.g. Enterprise, Pro, Basic"
          value={plan}
          onChange={setPlan}
        />
        <Input
          label="Start Date"
          type="date"
          value={startDate}
          onChange={setStartDate}
        />
        <Input
          label="End Date"
          type="date"
          value={endDate}
          onChange={setEndDate}
        />
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Save changes" : "Create subscription"}
          </Button>
        </div>
      </form>
    </ModalDialog>
  );
}
