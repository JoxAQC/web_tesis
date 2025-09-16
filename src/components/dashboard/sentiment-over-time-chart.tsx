"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartTooltipContent, ChartContainer, ChartTooltip, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

interface SentimentOverTimeChartProps {
  data: {
    date: string;
    positive: number;
    negative: number;
    neutral: number;
  }[];
}

export default function SentimentOverTimeChart({ data }: SentimentOverTimeChartProps) {
  const chartConfig = {
    positive: {
      label: "Positive",
      color: "hsl(var(--chart-2))",
    },
    negative: {
      label: "Negative",
      color: "hsl(var(--destructive))",
    },
    neutral: {
      label: "Neutral",
      color: "hsl(var(--muted-foreground))",
    },
  };

  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={<ChartTooltipContent indicator="line" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line type="monotone" dataKey="positive" stroke="var(--color-positive)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="negative" stroke="var(--color-negative)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="neutral" stroke="var(--color-neutral)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
