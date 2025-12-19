"use client";

import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Users,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
  Funnel,
  FunnelChart,
  Cell,
  LabelList,
} from "recharts";
import { useDealsStore } from "@/lib/stores/deals-store";

const funnelData = [
  { name: "Prospect", value: 30000000, fill: "hsl(var(--chart-1))" },
  { name: "Educate", value: 22000000, fill: "hsl(var(--chart-2))" },
  { name: "Close", value: 15000000, fill: "hsl(var(--chart-3))" },
  { name: "Onboard", value: 8000000, fill: "hsl(var(--chart-4))" },
  { name: "Retain", value: 7000000, fill: "hsl(var(--chart-5))" },
  { name: "Expand", value: 9000000, fill: "hsl(var(--primary))" },
];

const pipelineData = [
  { month: "Aug", pipeline: 850000, closed: 320000 },
  { month: "Sep", pipeline: 920000, closed: 410000 },
  { month: "Oct", pipeline: 1100000, closed: 380000 },
  { month: "Nov", pipeline: 980000, closed: 450000 },
  { month: "Dec", pipeline: 1050000, closed: 520000 },
  { month: "Jan", pipeline: 1125000, closed: 280000 },
];

const chartConfig = {
  pipeline: {
    label: "Pipeline",
    color: "hsl(var(--chart-1))",
  },
  closed: {
    label: "Closed Won",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const stageData = [
  { stage: "Prospecting", deals: 1, value: 95000, avgScore: 22 },
  { stage: "Discovery", deals: 1, value: 125000, avgScore: 45 },
  { stage: "Demo", deals: 1, value: 175000, avgScore: 63 },
  { stage: "Proposal", deals: 1, value: 450000, avgScore: 71 },
  { stage: "Negotiation", deals: 1, value: 280000, avgScore: 92 },
];

const insights = [
  {
    type: "positive" as const,
    title: "C-suite lift (+20% QoQ)",
    description:
      "Share of qualified leads from VP/CXO titles increased by ~20% vs Q1, improving meeting quality and enterprise access.",
  },
  {
    type: "negative" as const,
    title: "Persona mis-targeting (RevOps/Enablement)",
    description:
      "Disqualifications were concentrated in RevOps & Enablement personas, indicating weak buyer authority and poorer deal progression.",
  },
  {
    type: "neutral" as const,
    title: "Outbound underperformed",
    description:
      "Outbound reply rate at ~12% vs 18% last quarter; inbound events/webinars contributed the majority of SQLs and higher meeting-to-SQL yield.",
  },
];

export default function RevenuePage() {
  const { deals } = useDealsStore();

  const totalPipeline = deals.reduce((acc, d) => acc + d.amount, 0);
  const avgScore = Math.round(
    deals.reduce((acc, d) => acc + (d.overallScore || 0), 0) / deals.length
  );
  const weightedPipeline = deals.reduce(
    (acc, d) => acc + d.amount * ((d.aiProbability || d.probability) / 100),
    0
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Revenue Overview</h1>
        <p className="text-muted-foreground">
          Pipeline analytics and revenue funnel insights
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Pipeline</CardTitle>
            <DollarSign className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(totalPipeline / 1000).toFixed(0)}k
            </div>
            <div className="flex items-center text-xs text-emerald-600">
              <ArrowUpRight className="size-3 mr-1" />
              +12% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Weighted Pipeline</CardTitle>
            <Target className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(weightedPipeline / 1000).toFixed(0)}k
            </div>
            <div className="text-xs text-muted-foreground">
              Based on AI probability
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg MEDDIC Score</CardTitle>
            <Zap className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgScore}%</div>
            <Progress value={avgScore} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">SQL Conversion</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38%</div>
            <div className="flex items-center text-xs text-red-600">
              <ArrowDownRight className="size-3 mr-1" />
              -5% from target
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pipeline Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline Trend</CardTitle>
            <CardDescription>Pipeline value and closed won over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <AreaChart data={pipelineData}>
                <defs>
                  <linearGradient id="fillPipeline" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--chart-1))"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--chart-1))"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                  <linearGradient id="fillClosed" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--chart-2))"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--chart-2))"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis
                  tickFormatter={(value) => `$${value / 1000}k`}
                  tickLine={false}
                  axisLine={false}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        `$${((value as number) / 1000).toFixed(0)}k`
                      }
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="pipeline"
                  stroke="hsl(var(--chart-1))"
                  fill="url(#fillPipeline)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="closed"
                  stroke="hsl(var(--chart-2))"
                  fill="url(#fillClosed)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Pipeline by Stage */}
        <Card>
          <CardHeader>
            <CardTitle>Pipeline by Stage</CardTitle>
            <CardDescription>Deal value and MEDDIC scores by stage</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Value", color: "hsl(var(--chart-1))" },
                avgScore: { label: "Avg Score", color: "hsl(var(--chart-3))" },
              }}
              className="h-[300px] w-full"
            >
              <BarChart data={stageData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(value) => `$${value / 1000}k`}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="stage"
                  tickLine={false}
                  axisLine={false}
                  width={100}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) =>
                        name === "value"
                          ? `$${((value as number) / 1000).toFixed(0)}k`
                          : `${value}%`
                      }
                    />
                  }
                />
                <Bar
                  dataKey="value"
                  fill="hsl(var(--chart-1))"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Lead Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Generation</CardTitle>
            <CardDescription>This quarter's performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total leads generated</span>
              <span className="text-2xl font-bold">1,200</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Qualified MQLs</span>
              <span className="text-2xl font-bold">450</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">SQL conversion</span>
              <span className="text-2xl font-bold">38%</span>
            </div>
            <Progress value={38} className="h-2" />
          </CardContent>
        </Card>

        {/* Key Insights */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="size-5 text-primary" />
              Key Insights
            </CardTitle>
            <CardDescription>AI-generated analysis of pipeline health</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {insights.map((insight, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg ${
                  insight.type === "positive"
                    ? "bg-emerald-50 border-l-4 border-emerald-500 dark:bg-emerald-950/20"
                    : insight.type === "negative"
                    ? "bg-red-50 border-l-4 border-red-500 dark:bg-red-950/20"
                    : "bg-amber-50 border-l-4 border-amber-500 dark:bg-amber-950/20"
                }`}
              >
                <div className="flex items-start gap-3">
                  {insight.type === "positive" ? (
                    <TrendingUp className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : insight.type === "negative" ? (
                    <TrendingDown className="size-5 text-red-600 shrink-0 mt-0.5" />
                  ) : (
                    <Target className="size-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div
                      className={`font-medium ${
                        insight.type === "positive"
                          ? "text-emerald-700 dark:text-emerald-400"
                          : insight.type === "negative"
                          ? "text-red-700 dark:text-red-400"
                          : "text-amber-700 dark:text-amber-400"
                      }`}
                    >
                      {insight.title}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
