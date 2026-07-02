"use client";

import { Card, Title, AreaChart } from "@tremor/react";
import type { TimeSeriesPoint } from "@/server/analytics/types";

interface AreaChartWidgetProps {
  title: string;
  data: TimeSeriesPoint[];
  color?: string;
}

export function AreaChartWidget({ title, data, color = "indigo" }: AreaChartWidgetProps) {
  const chartData = data.map((point) => ({
    date: new Date(point.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: point.value,
  }));

  return (
    <Card className="bg-surface-100/80 border border-surface-300/40">
      <Title className="text-h5 text-surface-950">{title}</Title>
      <AreaChart
        data={chartData}
        index="date"
        categories={["value"]}
        colors={[color]}
        className="mt-4 h-48"
        showGradient
        showXAxis={false}
        showGridLines={false}
      />
    </Card>
  );
}
