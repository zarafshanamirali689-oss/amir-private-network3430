"use client";

import { Card, Metric, Text, Badge, Flex } from "@tremor/react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}

const trendColors = {
  up: "text-success-400",
  down: "text-danger-400",
  neutral: "text-surface-500",
};

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

export function KpiCard({ title, value, change, trend = "neutral" }: KpiCardProps) {
  const TrendIcon = trendIcons[trend];

  return (
    <Card className="bg-surface-100/80 border border-surface-300/40">
      <Flex justifyContent="between" alignItems="center">
        <Text className="text-body-sm text-surface-700">{title}</Text>
        {change !== undefined && (
          <Badge color={trend === "up" ? "emerald" : trend === "down" ? "red" : "gray"}>
            <div className="flex items-center gap-1">
              <TrendIcon className={`w-3 h-3 ${trendColors[trend]}`} />
              <span>{change > 0 ? "+" : ""}{change}%</span>
            </div>
          </Badge>
        )}
      </Flex>
      <Metric className="text-metric-2xl text-surface-950 mt-2">{value}</Metric>
    </Card>
  );
}
