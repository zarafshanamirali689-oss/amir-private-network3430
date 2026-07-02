"use client";

import { useState, useEffect } from "react";
import { ModalDialog } from "@/components/dashboard/modal-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UserListItem, Role } from "@/types";

interface UserFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    password?: string;
    role: Role;
  }) => Promise<void>;
  user?: UserListItem | null;
  loading?: boolean;
}

export function UserFormDialog({
  open,
  onClose,
  onSubmit,
  user,
  loading = false,
}: UserFormDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("VIEWER");
  const [error, setError] = useState("");

  const isEditing = !!user;

  useEffect(() => {
    if (open) {
      if (user) {
        setName(user.name || "");
        setEmail(user.email || "");
        setRole(user.role);
        setPassword("");
      } else {
        setName("");
        setEmail("");
        setPassword("");
        setRole("VIEWER");
      }
      setError("");
    }
  }, [open, user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!isEditing && !password) {
      setError("Password is required");
      return;
    }

    try {
      await onSubmit({
        name,
        email,
        ...(password && { password }),
        role,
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
      title={isEditing ? "Edit User" : "Create User"}
      description={isEditing ? "Update user information" : "Add a new user to the system"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-danger-500/10 text-danger-400 text-body-sm">
            {error}
          </div>
        )}
        <Input
          label="Name"
          placeholder="Full name"
          value={name}
          onChange={setName}
        />
        <Input
          label="Email"
          type="email"
          placeholder="user@example.com"
          value={email}
          onChange={setEmail}
        />
        {!isEditing && (
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={setPassword}
          />
        )}
        <div>
          <label className="block text-label-md text-surface-800 mb-1.5">
            Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full h-10 px-3.5 bg-surface-100 border border-surface-400/80 rounded-lg text-body-md text-surface-950 hover:border-surface-500 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 transition-all duration-200"
          >
            <option value="VIEWER">Viewer</option>
            <option value="EDITOR">Editor</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {isEditing ? "Save changes" : "Create user"}
          </Button>
        </div>
      </form>
    </ModalDialog>
  );
}
