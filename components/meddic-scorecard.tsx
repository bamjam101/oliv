"use client";

import { useState } from "react";
import {
  Target,
  User,
  ListChecks,
  GitBranch,
  AlertCircle,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { MEDDICScore } from "@/lib/types";

interface MEDDICScoreCardProps {
  meddic: MEDDICScore;
  overallScore: number;
}

interface ScoreItemProps {
  title: string;
  letter: string;
  icon: React.ReactNode;
  score: number;
  confidence: number;
  evidence: string[];
  gaps: string[];
  details?: React.ReactNode;
}

function ScoreItem({
  title,
  letter,
  icon,
  score,
  confidence,
  evidence,
  gaps,
  details,
}: ScoreItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 75) return "text-emerald-600 dark:text-emerald-400";
    if (score >= 50) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const getProgressColor = (score: number) => {
    if (score >= 75) return "[&>div]:bg-emerald-500";
    if (score >= 50) return "[&>div]:bg-amber-500";
    return "[&>div]:bg-red-500";
  };

  const getBgColor = (score: number) => {
    if (score >= 75) return "bg-emerald-50 dark:bg-emerald-950/20";
    if (score >= 50) return "bg-amber-50 dark:bg-amber-950/20";
    return "bg-red-50 dark:bg-red-950/20";
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div
        className={`rounded-lg border transition-all ${
          isOpen ? "ring-2 ring-primary/20" : ""
        }`}
      >
        <CollapsibleTrigger asChild>
          <button className="w-full p-4 flex items-center gap-4 hover:bg-accent/50 transition-colors rounded-lg">
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-lg ${getBgColor(
                score
              )}`}
            >
              <span className={`text-xl font-bold ${getScoreColor(score)}`}>
                {letter}
              </span>
            </div>

            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                {icon}
                <span className="font-medium">{title}</span>
                {gaps.length > 0 && (
                  <Badge variant="outline" className="text-xs ml-auto mr-4">
                    {gaps.length} gap{gaps.length !== 1 ? "s" : ""}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <Progress
                  value={score}
                  className={`h-2 flex-1 max-w-[200px] ${getProgressColor(score)}`}
                />
                <span className={`text-sm font-semibold ${getScoreColor(score)}`}>
                  {score}%
                </span>
                <span className="text-xs text-muted-foreground">
                  {confidence}% confidence
                </span>
              </div>
            </div>

            {isOpen ? (
              <ChevronUp className="size-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="size-5 text-muted-foreground" />
            )}
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="px-4 pb-4 pt-0 border-t">
            <div className="grid gap-4 md:grid-cols-2 pt-4">
              {/* Evidence */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="size-4" />
                  Evidence Found
                </div>
                {evidence.length > 0 ? (
                  <ul className="space-y-1.5">
                    {evidence.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <Sparkles className="size-3 mt-1 text-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No evidence captured yet
                  </p>
                )}
              </div>

              {/* Gaps */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="size-4" />
                  Gaps to Address
                </div>
                {gaps.length > 0 ? (
                  <ul className="space-y-1.5">
                    {gaps.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <Lightbulb className="size-3 mt-1 text-amber-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    No gaps identified - looking good!
                  </p>
                )}
              </div>
            </div>

            {details && <div className="mt-4 pt-4 border-t">{details}</div>}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export function MEDDICScorecard({ meddic, overallScore }: MEDDICScoreCardProps) {
  const getOverallColor = (score: number) => {
    if (score >= 75) return "from-emerald-500 to-emerald-600";
    if (score >= 50) return "from-amber-500 to-amber-600";
    return "from-red-500 to-red-600";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" />
              AI MEDDIC Scorecard
            </CardTitle>
            <CardDescription>
              Automatically scored from meeting transcripts and deal activity
            </CardDescription>
          </div>
          <div
            className={`flex flex-col items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${getOverallColor(
              overallScore
            )} text-white`}
          >
            <span className="text-2xl font-bold">{overallScore}</span>
            <span className="text-xs opacity-90">Overall</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <ScoreItem
          letter="M"
          title="Metrics"
          icon={<Target className="size-4 text-muted-foreground" />}
          score={meddic.metrics.score}
          confidence={meddic.metrics.confidence}
          evidence={meddic.metrics.evidence}
          gaps={meddic.metrics.gaps}
        />

        <ScoreItem
          letter="E"
          title="Economic Buyer"
          icon={<User className="size-4 text-muted-foreground" />}
          score={meddic.economicBuyer.score}
          confidence={meddic.economicBuyer.confidence}
          evidence={meddic.economicBuyer.evidence}
          gaps={meddic.economicBuyer.gaps}
          details={
            meddic.economicBuyer.identified && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <User className="size-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{meddic.economicBuyer.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {meddic.economicBuyer.title}
                  </div>
                </div>
                <Badge className="ml-auto">Economic Buyer</Badge>
              </div>
            )
          }
        />

        <ScoreItem
          letter="D"
          title="Decision Criteria"
          icon={<ListChecks className="size-4 text-muted-foreground" />}
          score={meddic.decisionCriteria.score}
          confidence={meddic.decisionCriteria.confidence}
          evidence={meddic.decisionCriteria.evidence}
          gaps={meddic.decisionCriteria.gaps}
          details={
            meddic.decisionCriteria.criteria.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2">
                  Identified Criteria:
                </div>
                <div className="flex flex-wrap gap-2">
                  {meddic.decisionCriteria.criteria.map((criterion, i) => (
                    <Badge key={i} variant="secondary">
                      {criterion}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          }
        />

        <ScoreItem
          letter="D"
          title="Decision Process"
          icon={<GitBranch className="size-4 text-muted-foreground" />}
          score={meddic.decisionProcess.score}
          confidence={meddic.decisionProcess.confidence}
          evidence={meddic.decisionProcess.evidence}
          gaps={meddic.decisionProcess.gaps}
          details={
            meddic.decisionProcess.stages.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-3">Process Stages:</div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {meddic.decisionProcess.stages.map((stage, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div
                        className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                          stage === meddic.decisionProcess.currentStage
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {stage}
                      </div>
                      {i < meddic.decisionProcess.stages.length - 1 && (
                        <div className="w-4 h-0.5 bg-muted" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          }
        />

        <ScoreItem
          letter="I"
          title="Identify Pain"
          icon={<AlertCircle className="size-4 text-muted-foreground" />}
          score={meddic.identifyPain.score}
          confidence={meddic.identifyPain.confidence}
          evidence={meddic.identifyPain.evidence}
          gaps={meddic.identifyPain.gaps}
          details={
            meddic.identifyPain.pains.length > 0 && (
              <div>
                <div className="text-sm font-medium mb-2">Identified Pains:</div>
                <ul className="space-y-2">
                  {meddic.identifyPain.pains.map((pain, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm p-2 rounded bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="size-4 mt-0.5 shrink-0" />
                      {pain}
                    </li>
                  ))}
                </ul>
              </div>
            )
          }
        />

        <ScoreItem
          letter="C"
          title="Champion"
          icon={<UserCheck className="size-4 text-muted-foreground" />}
          score={meddic.champion.score}
          confidence={meddic.champion.confidence}
          evidence={meddic.champion.evidence}
          gaps={meddic.champion.gaps}
          details={
            meddic.champion.identified && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                  <UserCheck className="size-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <div className="font-medium">{meddic.champion.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {meddic.champion.title}
                  </div>
                </div>
                <Badge className="ml-auto bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400">
                  Champion
                </Badge>
              </div>
            )
          }
        />
      </CardContent>
    </Card>
  );
}
