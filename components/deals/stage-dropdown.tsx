"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { DealStage } from "@/lib/types";

const stages: { value: DealStage; label: string; progress: number }[] = [
  { value: "prospecting", label: "Prospecting", progress: 10 },
  { value: "qualification", label: "Qualification", progress: 25 },
  { value: "discovery", label: "Discovery", progress: 40 },
  { value: "demo", label: "Demo", progress: 55 },
  { value: "proposal", label: "Proposal", progress: 70 },
  { value: "negotiation", label: "Negotiation", progress: 85 },
  { value: "closed_won", label: "Closed Won", progress: 100 },
  { value: "closed_lost", label: "Closed Lost", progress: 0 },
];

const stageColors: Record<DealStage, string> = {
  prospecting: "bg-slate-400",
  qualification: "bg-red-400",
  discovery: "bg-orange-400",
  demo: "bg-amber-400",
  proposal: "bg-yellow-400",
  negotiation: "bg-lime-400",
  closed_won: "bg-green-500",
  closed_lost: "bg-red-500",
};

interface StageDropdownProps {
  value: DealStage;
  onChange?: (stage: DealStage) => void;
  readonly?: boolean;
}

export function StageDropdown({ value, onChange, readonly = false }: StageDropdownProps) {
  const [open, setOpen] = useState(false);
  const currentStage = stages.find((s) => s.value === value) || stages[0];

  const handleSelect = (stage: DealStage) => {
    onChange?.(stage);
    setOpen(false);
  };

  if (readonly) {
    return (
      <div className="flex flex-col gap-1.5 min-w-[120px]">
        <span className="text-sm font-medium text-foreground">
          {currentStage.label}
        </span>
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", stageColors[value])}
            style={{ width: `${currentStage.progress}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button className="flex flex-col gap-1.5 min-w-[120px] text-left hover:opacity-80 transition-opacity">
          <span className="text-sm font-medium text-foreground flex items-center gap-1">
            {currentStage.label}
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </span>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all", stageColors[value])}
              style={{ width: `${currentStage.progress}%` }}
            />
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        {stages.map((stage) => (
          <DropdownMenuItem
            key={stage.value}
            onClick={() => handleSelect(stage.value)}
            className={cn(
              "flex items-center gap-2 cursor-pointer",
              value === stage.value && "bg-primary/10"
            )}
          >
            <div className={cn("size-2 rounded-full", stageColors[stage.value])} />
            <span>{stage.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
