"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/dashboard/skeleton";
import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import type { VpnNode } from "@/server/vpn/types";

export default function VpnNodesPage() {
  const [nodes, setNodes] = useState<VpnNode[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNodes = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/vpn/stats");
      if (response.ok) {
        // Nodes would come from a dedicated endpoint
        setNodes([]);
      }
    } catch {
      setNodes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNodes();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="VPN Nodes"
          subtitle="Monitor server status and health"
          actions={
            <Button variant="secondary" icon={<RefreshCw className="w-4 h-4" />} onClick={fetchNodes}>
              Refresh
            </Button>
          }
        />

        {loading ? (
          <Skeleton className="h-64 rounded-2xl" />
        ) : nodes.length === 0 ? (
          <div className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-12 text-center">
            <WifiOff className="w-12 h-12 text-surface-400 mx-auto mb-4" />
            <h3 className="text-h4 text-surface-950 mb-2">No nodes configured</h3>
            <p className="text-body-sm text-surface-700">
              Configure your VPN provider to see node status
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nodes.map((node) => (
              <div
                key={node.id}
                className="bg-surface-100/80 border border-surface-300/40 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-h5 text-surface-950">{node.name}</h3>
                  <Badge
                    variant={node.status === "online" ? "success" : "danger"}
                    size="sm"
                  >
                    {node.status === "online" ? (
                      <Wifi className="w-3 h-3 mr-1" />
                    ) : (
                      <WifiOff className="w-3 h-3 mr-1" />
                    )}
                    {node.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-body-sm">
                  <div className="flex justify-between">
                    <span className="text-surface-700">Address</span>
                    <span className="text-surface-900">{node.address}:{node.port}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-700">Protocol</span>
                    <span className="text-surface-900">{node.protocol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-surface-700">Users</span>
                    <span className="text-surface-900">{node.usersCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
