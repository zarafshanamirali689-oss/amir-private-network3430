"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Dashboard Error]", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-danger-500/10 border border-danger-500/20 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8 text-danger-400" />
        </div>
        <div className="space-y-2">
          <h2 className="text-h3 text-surface-950">Something went wrong</h2>
          <p className="text-body-md text-surface-700">
            An unexpected error occurred while loading this page.
          </p>
          {error.digest && (
            <p className="text-caption-sm text-surface-500">
              Error ID: {error.digest}
            </p>
          )}
        </div>
        <Button onClick={reset} variant="secondary">
          Try again
        </Button>
      </div>
    </div>
  );
}
