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
import type { ForecastCategory } from "@/lib/types";

const forecasts: { value: ForecastCategory; label: string }[] = [
  { value: "pipeline", label: "Pipeline" },
  { value: "best_case", label: "Best Case" },
  { value: "commit", label: "Commit" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

const forecastColors: Record<ForecastCategory, { bg: string; text: string; bar: string }> = {
  pipeline: { bg: "bg-amber-50", text: "text-amber-700", bar: "bg-amber-400" },
  best_case: { bg: "bg-emerald-50", text: "text-emerald-700", bar: "bg-emerald-400" },
  commit: { bg: "bg-blue-50", text: "text-blue-700", bar: "bg-blue-400" },
  won: { bg: "bg-green-50", text: "text-green-700", bar: "bg-green-500" },
  lost: { bg: "bg-red-50", text: "text-red-700", bar: "bg-red-500" },
};

interface ForecastDropdownProps {
  value: ForecastCategory;
  onChange?: (category: ForecastCategory) => void;
  readonly?: boolean;
}

export function ForecastDropdown({ value, onChange, readonly = false }: ForecastDropdownProps) {
  const [open, setOpen] = useState(false);
  const currentForecast = forecasts.find((f) => f.value === value) || forecasts[0];
  const colors = forecastColors[value];

  const handleSelect = (category: ForecastCategory) => {
    onChange?.(category);
    setOpen(false);
  };

  if (readonly) {
    return (
      <div className="flex flex-col gap-1.5 min-w-[100px]">
        <span className={cn("text-sm font-medium", colors.text)}>
          {currentForecast.label}
        </span>
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div className={cn("h-full w-full rounded-full", colors.bar)} />
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button className="flex flex-col gap-1.5 min-w-[100px] text-left hover:opacity-80 transition-opacity">
          <span className={cn("text-sm font-medium flex items-center gap-1", colors.text)}>
            {currentForecast.label}
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </span>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div className={cn("h-full w-full rounded-full", colors.bar)} />
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-40">
        {forecasts.map((forecast) => {
          const itemColors = forecastColors[forecast.value];
          return (
            <DropdownMenuItem
              key={forecast.value}
              onClick={() => handleSelect(forecast.value)}
              className={cn(
                "flex items-center gap-2 cursor-pointer",
                value === forecast.value && "bg-primary/10"
              )}
            >
              <div className={cn("size-2 rounded-full", itemColors.bar)} />
              <span>{forecast.label}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
