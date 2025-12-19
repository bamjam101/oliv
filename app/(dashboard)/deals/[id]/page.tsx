"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Mail,
  ExternalLink,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MEDDICScorecard } from "@/components/meddic-scorecard";
import { useDealsStore } from "@/lib/stores/deals-store";
import { useMeetingsStore } from "@/lib/stores/meetings-store";
import type { DealStage, Contact } from "@/lib/types";

const stageLabels: Record<DealStage, string> = {
  prospecting: "Prospecting",
  qualification: "Qualification",
  discovery: "Discovery",
  demo: "Demo",
  proposal: "Proposal",
  negotiation: "Negotiation",
  closed_won: "Closed Won",
  closed_lost: "Closed Lost",
};

const stageOrder: DealStage[] = [
  "prospecting",
  "qualification",
  "discovery",
  "demo",
  "proposal",
  "negotiation",
  "closed_won",
];

const roleColors: Record<Contact["role"], string> = {
  champion: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  economic_buyer: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  influencer: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  blocker: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  user: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

export default function DealDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getDealById } = useDealsStore();
  const { getMeetingsByDeal } = useMeetingsStore();

  const deal = getDealById(id);
  const meetings = getMeetingsByDeal(id);

  if (!deal) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-xl font-semibold mb-2">Deal not found</h2>
        <p className="text-muted-foreground mb-4">
          The deal you're looking for doesn't exist.
        </p>
        <Button onClick={() => router.push("/deals")}>
          <ArrowLeft className="mr-2 size-4" />
          Back to Deals
        </Button>
      </div>
    );
  }

  const forecastGap = deal.probability - (deal.aiProbability || deal.probability);
  const currentStageIndex = stageOrder.indexOf(deal.stage);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Button
              variant="ghost"
              size="sm"
              className="-ml-2"
              onClick={() => router.push("/deals")}
            >
              <ArrowLeft className="mr-1 size-4" />
              Deals
            </Button>
            <ChevronRight className="size-4" />
            <span>{deal.company}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{deal.name}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Building2 className="size-4" />
              {deal.company}
            </div>
            <div className="flex items-center gap-1">
              <Users className="size-4" />
              {deal.owner}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 size-4" />
            Re-analyze
          </Button>
          <Button size="sm">Edit Deal</Button>
        </div>
      </div>

      {/* Stage Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            {stageOrder.map((stage, i) => (
              <div key={stage} className="flex items-center flex-1">
                <div
                  className={`flex flex-col items-center ${
                    i <= currentStageIndex ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      i < currentStageIndex
                        ? "bg-primary text-primary-foreground"
                        : i === currentStageIndex
                        ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                        : "bg-muted"
                    }`}
                  >
                    {i < currentStageIndex ? (
                      <CheckCircle2 className="size-5" />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span className="text-xs mt-1.5 font-medium">
                    {stageLabels[stage]}
                  </span>
                </div>
                {i < stageOrder.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 ${
                      i < currentStageIndex ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - MEDDIC Scorecard */}
        <div className="lg:col-span-2 space-y-6">
          {deal.meddic && (
            <MEDDICScorecard
              meddic={deal.meddic}
              overallScore={deal.overallScore || 0}
            />
          )}

          {/* Recent Meetings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="size-5" />
                Meeting History
              </CardTitle>
              <CardDescription>
                Recent meetings and AI-extracted insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              {meetings.length > 0 ? (
                <div className="space-y-4">
                  {meetings.map((meeting) => (
                    <div
                      key={meeting.id}
                      className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-medium">{meeting.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(meeting.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              month: "long",
                              day: "numeric",
                            })}{" "}
                            &middot; {meeting.duration} minutes
                          </div>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {meeting.type.replace("_", " ")}
                        </Badge>
                      </div>
                      {meeting.summary && (
                        <p className="text-sm text-muted-foreground mb-3">
                          {meeting.summary}
                        </p>
                      )}
                      {meeting.aiInsights && meeting.aiInsights.length > 0 && (
                        <div className="space-y-2">
                          <div className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                            <Sparkles className="size-3" />
                            AI Insights
                          </div>
                          <div className="grid gap-2">
                            {meeting.aiInsights.map((insight, i) => (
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
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="size-12 mx-auto mb-2" />
                  <p>No meetings recorded yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Deal Info */}
        <div className="space-y-6">
          {/* Deal Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Deal Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-semibold text-lg">
                  ${deal.amount.toLocaleString()}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Close Date</span>
                <span className="font-medium">
                  {new Date(deal.closeDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Rep Forecast</span>
                  <span className="font-medium">{deal.probability}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Sparkles className="size-3" />
                    AI Probability
                  </span>
                  <span className="font-medium">{deal.aiProbability}%</span>
                </div>
                {Math.abs(forecastGap) >= 5 && (
                  <div
                    className={`flex items-center gap-2 p-2 rounded-lg text-sm ${
                      forecastGap > 0
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                    }`}
                  >
                    {forecastGap > 0 ? (
                      <>
                        <TrendingDown className="size-4" />
                        AI suggests {Math.abs(forecastGap)}% lower probability
                      </>
                    ) : (
                      <>
                        <TrendingUp className="size-4" />
                        AI suggests {Math.abs(forecastGap)}% higher probability
                      </>
                    )}
                  </div>
                )}
              </div>
              <Separator />
              <div className="space-y-2">
                <span className="text-muted-foreground">Next Step</span>
                <p className="text-sm">{deal.nextStep || "No next step defined"}</p>
              </div>
            </CardContent>
          </Card>

          {/* Risk Factors */}
          <Card
            className={
              deal.riskLevel === "high"
                ? "border-red-200 dark:border-red-900"
                : deal.riskLevel === "medium"
                ? "border-amber-200 dark:border-amber-900"
                : ""
            }
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle
                  className={`size-5 ${
                    deal.riskLevel === "high"
                      ? "text-red-500"
                      : deal.riskLevel === "medium"
                      ? "text-amber-500"
                      : "text-emerald-500"
                  }`}
                />
                Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                className={`mb-4 ${
                  deal.riskLevel === "high"
                    ? "bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400"
                    : deal.riskLevel === "medium"
                    ? "bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400"
                    : "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400"
                }`}
              >
                {deal.riskLevel.charAt(0).toUpperCase() + deal.riskLevel.slice(1)}{" "}
                Risk
              </Badge>
              {deal.riskFactors.length > 0 ? (
                <ul className="space-y-2">
                  {deal.riskFactors.map((factor, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <AlertTriangle className="size-4 mt-0.5 text-amber-500 shrink-0" />
                      {factor}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-emerald-600 dark:text-emerald-400">
                  No significant risks identified
                </p>
              )}
            </CardContent>
          </Card>

          {/* Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-5" />
                Key Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {deal.contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <Avatar className="size-10">
                    <AvatarFallback className="text-xs bg-primary/10">
                      {contact.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">
                      {contact.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {contact.title}
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-xs capitalize shrink-0 ${
                      roleColors[contact.role]
                    }`}
                  >
                    {contact.role.replace("_", " ")}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
