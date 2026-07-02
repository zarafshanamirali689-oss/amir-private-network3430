"use client";

import { Card, Title, LineChart } from "@tremor/react";
import type { TimeSeriesPoint } from "@/server/analytics/types";

interface LineChartWidgetProps {
  title: string;
  data: TimeSeriesPoint[];
  color?: string;
}

export function LineChartWidget({ title, data, color = "blue" }: LineChartWidgetProps) {
  const chartData = data.map((point) => ({
    date: new Date(point.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: point.value,
  }));

  return (
    <Card className="bg-surface-100/80 border border-surface-300/40">
      <Title className="text-h5 text-surface-950">{title}</Title>
      <LineChart
        data={chartData}
        index="date"
        categories={["value"]}
        colors={[color]}
        className="mt-4 h-48"
        showXAxis={false}
        showGridLines={false}
      />
    </Card>
  );
}
