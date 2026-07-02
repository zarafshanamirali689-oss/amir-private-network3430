"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { HelpCircle } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Help"
        subtitle="Documentation and support"
      />
      <EmptyState
        title="Coming soon"
        description="Help center and documentation will be available in a future update."
        icon={<HelpCircle className="w-8 h-8" />}
      />
    </div>
  );
}
