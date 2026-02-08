"use client"

import { useMemo, useState } from "react"
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { useIsMobile } from "@/hooks/use-mobile"
import type { DailyRecord } from "@/mock/data"


type MetricKey = "sales" | "inventoryRotation" | "availableInventory";

const metricConfig: Record<
    MetricKey,
    { label: string; color: string; prefix: string; suffix: string }
> = {
    sales: {
        label: "Ventas ($)",
        color: "hsl(259 80% 55%)",
        prefix: "$",
        suffix: "",
    },
    inventoryRotation: {
        label: "Rotación",
        color: "hsl(200 80% 55%)",
        prefix: "",
        suffix: "x",
    },
    availableInventory: {
        label: "Inventario",
        color: "hsl(35 92% 60%)",
        prefix: "",
        suffix: " uds",
    },
}

interface TrendChartProps {
    data: DailyRecord[];
}
export const TrendCharts = ({ data }: TrendChartProps) => {

    const [activeMetric, setActiveMetric] = useState<MetricKey>("sales");
    const isMobile = useIsMobile();


    const gridColor = "hsl(var(--border))";
    const tickColor = "hsl(var(--muted-foreground))";
    
    const config = metricConfig[activeMetric];
    const xAxisInterval = isMobile
        ? Math.ceil(data.length / 4)
        : data.length > 30
            ? Math.floor(data.length / 8)
            : data.length > 14
                ? 2
                : 0


    const chartConfig = useMemo(() => ({
        [activeMetric]: {
            label: config.label,
            color: config.color,
        },
    }), [activeMetric, config] );


    return (
        <Card className="border-border bg-card">

            <CardHeader className="flex flex-col gap-4 pb-2 sm:flex-row sm:items-center sm:justify-between">

                <CardTitle className="text-lg font-semibold text-foreground">
                    Tendencia Histórica
                </CardTitle>

                <Tabs
                    value={activeMetric}
                    onValueChange={(v) => setActiveMetric(v as MetricKey)}
                >
                    <TabsList className="bg-secondary">
                        <TabsTrigger value="sales" className="text-xs cursor-pointer">
                            Ventas
                        </TabsTrigger>
                        <TabsTrigger value="inventoryRotation" className="text-xs cursor-pointer">
                            Rotación
                        </TabsTrigger>
                        <TabsTrigger value="availableInventory" className="text-xs cursor-pointer">
                            Inventario
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

            </CardHeader>

            <CardContent className="pt-4">
                <ChartContainer config={chartConfig} className="h-80 w-full">
                    {activeMetric === "sales" ? (
            
                        <BarChart
                            data={data}
                            margin={{ top: 5, right: 10, left: 10, bottom: 0 }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={gridColor}
                                vertical={false}
                            />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: tickColor, fontSize: isMobile ? 10 : 12 }}
                                interval={xAxisInterval}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tick={{ fill: tickColor, fontSize: 12 }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                            />
                            <ChartTooltip
                                content={
                                    <ChartTooltipContent
                                        formatter={(value) =>
                                            `${config.prefix}${Number(value).toLocaleString()}${config.suffix}`
                                        }
                                    />
                                }
                            />
                            <Bar
                                dataKey={activeMetric}
                                fill={config.color}
                                radius={[4, 4, 0, 0]}
                                opacity={0.85}
                            />

                        </BarChart>

                    ) : (

                        <AreaChart
                            data={data}
                            margin={{ top: 5, right: 10, left: 10, bottom: 0 }}
                        >

                            <defs>
                                <linearGradient
                                    id={`gradient-${activeMetric}`}
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor={config.color}
                                        stopOpacity={0.3}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor={config.color}
                                        stopOpacity={0.02}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={gridColor}
                                vertical={false}
                            />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: tickColor, fontSize: isMobile ? 10 : 12 }}
                                interval={xAxisInterval}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tick={{ fill: tickColor, fontSize: 12 }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(v) =>
                                    activeMetric === "inventoryRotation"
                                    ? `${v}x`
                                    : v.toLocaleString()
                                }
                            />
                            <ChartTooltip
                                content={
                                    <ChartTooltipContent
                                        formatter={(value) =>
                                            `${config.prefix}${Number(value).toLocaleString()}${config.suffix}`
                                        }
                                    />
                                }
                            />
                            <Area
                                type="monotone"
                                dataKey={activeMetric}
                                stroke={config.color}
                                strokeWidth={2}
                                fill={`url(#gradient-${activeMetric})`}
                            />

                        </AreaChart>

                    )}
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
