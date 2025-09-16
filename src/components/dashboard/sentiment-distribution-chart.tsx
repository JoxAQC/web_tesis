"use client"

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ChartTooltipContent, ChartContainer, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

interface SentimentDistributionChartProps {
  data: {
    name: string;
    value: number;
    fill: string;
  }[];
}

export default function SentimentDistributionChart({ data }: SentimentDistributionChartProps) {
    const chartConfig = data.reduce((acc, item) => {
    acc[item.name] = { label: item.name, color: item.fill };
    return acc;
  }, {});

  const totalValue = React.useMemo(() => {
    return data.reduce((acc, curr) => acc + curr.value, 0);
  }, [data]);

  return (
    <div className="h-[300px] w-full">
      <ChartContainer
        config={chartConfig}
        className="mx-auto flex aspect-square h-full items-center justify-center pb-0"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              strokeWidth={5}
            >
              <Cell fill="var(--color-positive)" />
              <Cell fill="var(--color-negative)" />
              <Cell fill="var(--color-neutral)" />
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
