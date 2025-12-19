"use client";

import { cn } from "@/lib/utils";

interface QualificationBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function QualificationBadge({
  score,
  size = "md",
  showLabel = false
}: QualificationBadgeProps) {
  // Determine color based on score
  const getColor = (score: number) => {
    if (score >= 80) return { ring: "stroke-emerald-500", text: "text-emerald-600", bg: "bg-emerald-50" };
    if (score >= 60) return { ring: "stroke-amber-500", text: "text-amber-600", bg: "bg-amber-50" };
    return { ring: "stroke-red-500", text: "text-red-600", bg: "bg-red-50" };
  };

  const colors = getColor(score);

  const sizeClasses = {
    sm: { container: "size-8", text: "text-xs", stroke: 3, radius: 12 },
    md: { container: "size-10", text: "text-sm", stroke: 3, radius: 16 },
    lg: { container: "size-12", text: "text-base", stroke: 4, radius: 20 },
  };

  const { container, text, stroke, radius } = sizeClasses[size];
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const viewBoxSize = (radius + stroke) * 2;
  const center = radius + stroke;

  return (
    <div className="flex items-center gap-2">
      <div className={cn("relative flex items-center justify-center", container)}>
        <svg
          className="absolute -rotate-90"
          width="100%"
          height="100%"
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        >
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-muted/30"
          />
          {/* Progress circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={cn(colors.ring, "transition-all duration-500")}
          />
        </svg>
        <span className={cn("font-semibold", text, colors.text)}>
          {score}
        </span>
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground">
          MEDDIC
        </span>
      )}
    </div>
  );
}
