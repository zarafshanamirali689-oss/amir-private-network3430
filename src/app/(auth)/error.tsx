"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Auth Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-surface-50">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-danger-500/10 border border-danger-500/20 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8 text-danger-400" />
        </div>
        <div className="space-y-2">
          <h2 className="text-h3 text-surface-950">Authentication error</h2>
          <p className="text-body-md text-surface-700">
            There was a problem with authentication. Please try again.
          </p>
        </div>
        <Button onClick={reset} variant="secondary">
          Try again
        </Button>
      </div>
    </div>
  );
}
