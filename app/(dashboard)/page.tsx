"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Target,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useDealsStore } from "@/lib/stores/deals-store";
import { useMeetingsStore } from "@/lib/stores/meetings-store";

export default function DashboardPage() {
  const { deals } = useDealsStore();
  const { meetings } = useMeetingsStore();

  // Calculate metrics
  const totalPipeline = deals.reduce((acc, deal) => acc + deal.amount, 0);
  const highRiskDeals = deals.filter((d) => d.riskLevel === "high");
  const lowRiskDeals = deals.filter((d) => d.riskLevel === "low");
  const avgMeddicScore = Math.round(
    deals.reduce((acc, deal) => acc + (deal.overallScore || 0), 0) / deals.length
  );
  const forecastGap = deals.reduce(
    (acc, deal) => acc + (deal.probability - (deal.aiProbability || deal.probability)),
    0
  );

  const upcomingMeetings = meetings
    .filter((m) => new Date(m.date) >= new Date())
    .slice(0, 3);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            AI-powered deal intelligence and MEDDIC scoring
          </p>
        </div>
        <Button asChild>
          <Link href="/deals">
            View All Deals
            <ArrowUpRight className="ml-2 size-4" />
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Pipeline</CardTitle>
            <Target className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(totalPipeline / 1000).toFixed(0)}k
            </div>
            <p className="text-xs text-muted-foreground">
              {deals.length} active deals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg MEDDIC Score</CardTitle>
            <CheckCircle2 className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgMeddicScore}%</div>
            <Progress value={avgMeddicScore} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">High Risk Deals</CardTitle>
            <AlertTriangle className="size-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-700 dark:text-amber-500">
              {highRiskDeals.length}
            </div>
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Forecast Gap</CardTitle>
            {forecastGap > 0 ? (
              <TrendingUp className="size-4 text-emerald-600" />
            ) : (
              <TrendingDown className="size-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                forecastGap > 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {forecastGap > 0 ? "+" : ""}
              {forecastGap}%
            </div>
            <p className="text-xs text-muted-foreground">
              Rep vs AI probability gap
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* High Risk Deals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-amber-600" />
              Deals Needing Attention
            </CardTitle>
            <CardDescription>
              These deals have low MEDDIC scores or identified risks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {highRiskDeals.slice(0, 3).map((deal) => (
              <Link
                key={deal.id}
                href={`/deals/${deal.id}`}
                className="block p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="font-medium">{deal.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {deal.company}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">
                      ${(deal.amount / 1000).toFixed(0)}k
                    </div>
                    <Badge
                      variant="destructive"
                      className="mt-1 text-xs"
                    >
                      Score: {deal.overallScore}%
                    </Badge>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {deal.riskFactors.slice(0, 2).map((risk, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {risk}
                    </Badge>
                  ))}
                </div>
              </Link>
            ))}
            {highRiskDeals.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle2 className="size-12 mx-auto mb-2 text-emerald-500" />
                <p>No high-risk deals detected</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Healthy Deals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-emerald-600" />
              On Track Deals
            </CardTitle>
            <CardDescription>
              Strong MEDDIC scores and healthy pipeline progression
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {lowRiskDeals.slice(0, 3).map((deal) => (
              <Link
                key={deal.id}
                href={`/deals/${deal.id}`}
                className="block p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="font-medium">{deal.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {deal.company}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">
                      ${(deal.amount / 1000).toFixed(0)}k
                    </div>
                    <Badge
                      className="mt-1 text-xs bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400"
                    >
                      Score: {deal.overallScore}%
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <Progress value={deal.overallScore} className="h-1.5" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Meetings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="size-5" />
            Recent Meetings with AI Insights
          </CardTitle>
          <CardDescription>
            AI-analyzed meetings with MEDDIC-related insights
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {meetings.slice(0, 3).map((meeting) => (
              <div
                key={meeting.id}
                className="p-4 rounded-lg border bg-card space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-sm">{meeting.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(meeting.date).toLocaleDateString()} &middot;{" "}
                      {meeting.duration}min
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {meeting.type.replace("_", " ")}
                  </Badge>
                </div>
                {meeting.aiInsights && meeting.aiInsights.length > 0 && (
                  <div className="space-y-1.5">
                    {meeting.aiInsights.slice(0, 2).map((insight, i) => (
                      <div
                        key={i}
                        className={`text-xs p-2 rounded ${
                          insight.type === "positive"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                            : insight.type === "negative"
                            ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                            : insight.type === "action"
                            ? "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {insight.content}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
