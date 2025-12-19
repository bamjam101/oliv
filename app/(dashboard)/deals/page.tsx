"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Settings2,
  Sparkles,
  Calendar,
  LayoutGrid,
} from "lucide-react";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  DataTableRow,
  DataTableHead,
  DataTableCell,
} from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useDealsStore } from "@/lib/stores/deals-store";
import { useViewsStore } from "@/lib/stores/views-store";
import { ViewsDropdown } from "@/components/views-dropdown";
import { StageDropdown } from "@/components/deals/stage-dropdown";
import { ForecastDropdown } from "@/components/deals/forecast-dropdown";
import { QualificationBadge } from "@/components/deals/qualification-badge";
import type { Deal } from "@/lib/types";

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

// Check if date is urgent (within 7 days or past)
const isDateUrgent = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays <= 7;
};

// Next step icon based on content
const getNextStepIcon = (nextStep: string) => {
  if (nextStep.toLowerCase().includes("blocked")) {
    return <div className="size-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
      <span className="text-amber-600 text-xs">!</span>
    </div>;
  }
  if (nextStep.toLowerCase().includes("meeting")) {
    return <div className="size-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
      <Calendar className="size-3 text-emerald-600" />
    </div>;
  }
  return <div className="size-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
    <LayoutGrid className="size-3 text-blue-600" />
  </div>;
};

export default function DealsPage() {
  const { deals, updateDeal } = useDealsStore();
  const { views, activeViewId, setActiveView, togglePinned, reorderViews } = useViewsStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Get deal views sorted by order
  const dealViews = useMemo(() =>
    views.filter((v) => v.type === "deals").sort((a, b) => a.order - b.order),
    [views]
  );

  const pinnedViews = useMemo(() =>
    dealViews.filter((v) => v.pinned),
    [dealViews]
  );

  // Get current active view
  const activeView = dealViews.find((v) => v.id === activeViewId) || dealViews[0];

  // Apply filters based on active view and search
  const filteredDeals = useMemo(() => {
    let result = [...deals];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (deal) =>
          deal.name.toLowerCase().includes(query) ||
          deal.company.toLowerCase().includes(query)
      );
    }

    // Apply view-specific filters
    if (activeView?.filters) {
      if (activeView.filters.riskLevel) {
        result = result.filter((deal) => deal.riskLevel === activeView.filters.riskLevel);
      }
    }

    // Apply sorting
    if (activeView?.sortBy) {
      result.sort((a, b) => {
        const aVal = a[activeView.sortBy as keyof Deal];
        const bVal = b[activeView.sortBy as keyof Deal];

        if (typeof aVal === "string" && typeof bVal === "string") {
          return activeView.sortOrder === "asc"
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }
        if (typeof aVal === "number" && typeof bVal === "number") {
          return activeView.sortOrder === "asc" ? aVal - bVal : bVal - aVal;
        }
        return 0;
      });
    }

    return result;
  }, [deals, searchQuery, activeView]);

  // Count deals for the active view
  const dealCount = filteredDeals.length;

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <h1 className="text-xl font-semibold text-foreground">Deals</h1>
      </div>

      {/* Toolbar */}
      <div className="border-b border-border bg-card px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left side - View tabs */}
          <div className="flex items-center gap-1">
            {pinnedViews.map((view) => (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all",
                  activeViewId === view.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <LayoutGrid className="size-4" />
                {view.name}
                {activeViewId === view.id && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-primary-foreground/20">
                    {dealCount}
                  </span>
                )}
              </button>
            ))}

            {/* Views dropdown */}
            <ViewsDropdown
              views={dealViews}
              activeViewId={activeViewId}
              onViewSelect={setActiveView}
              onTogglePinned={togglePinned}
              onReorder={reorderViews}
            />
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-44 h-9 bg-background"
              />
            </div>

            {/* Filter button */}
            <Button variant="ghost" size="icon" className="size-9">
              <SlidersHorizontal className="size-4" />
            </Button>

            {/* Settings button */}
            <Button variant="ghost" size="icon" className="size-9">
              <Settings2 className="size-4" />
            </Button>

            {/* Add Column button */}
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Sparkles className="size-4" />
              Add Column
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden p-6">
        <DataTable className="h-full flex flex-col">
          <table className="w-full min-w-[1000px]">
            <DataTableHeader>
              <tr>
                <DataTableHead sticky className="w-52 min-w-52">
                  Deal Name
                </DataTableHead>
                <DataTableHead className="w-36 min-w-36">
                  Stage
                </DataTableHead>
                <DataTableHead className="w-28 min-w-28">
                  Amount
                </DataTableHead>
                <DataTableHead className="w-32 min-w-32">
                  Forecast Category
                </DataTableHead>
                <DataTableHead className="w-32 min-w-32">
                  Close Date
                </DataTableHead>
                <DataTableHead className="min-w-72">
                  Next Step
                </DataTableHead>
                <DataTableHead className="w-28 min-w-28">
                  Qualification
                </DataTableHead>
              </tr>
            </DataTableHeader>
            <DataTableBody>
              {filteredDeals.map((deal) => (
                <DataTableRow key={deal.id}>
                  {/* Deal Name - Sticky */}
                  <DataTableCell sticky className="w-52 min-w-52">
                    <Link
                      href={`/deals/${deal.id}`}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {deal.name}
                    </Link>
                  </DataTableCell>

                  {/* Stage */}
                  <DataTableCell className="w-36 min-w-36">
                    <StageDropdown
                      value={deal.stage}
                      onChange={(stage) => updateDeal(deal.id, { stage })}
                    />
                  </DataTableCell>

                  {/* Amount */}
                  <DataTableCell className="w-28 min-w-28">
                    <span className="text-sm font-medium text-foreground">
                      {formatCurrency(deal.amount)}
                    </span>
                  </DataTableCell>

                  {/* Forecast Category */}
                  <DataTableCell className="w-32 min-w-32">
                    <ForecastDropdown
                      value={deal.forecastCategory}
                      onChange={(forecastCategory) => updateDeal(deal.id, { forecastCategory })}
                    />
                  </DataTableCell>

                  {/* Close Date */}
                  <DataTableCell className="w-32 min-w-32">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm border",
                      isDateUrgent(deal.closeDate)
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-border bg-muted/50 text-foreground"
                    )}>
                      {formatDate(deal.closeDate)}
                      {isDateUrgent(deal.closeDate) && (
                        <span className="size-1.5 rounded-full bg-red-500" />
                      )}
                    </span>
                  </DataTableCell>

                  {/* Next Step */}
                  <DataTableCell className="min-w-72">
                    {deal.nextStep && (
                      <div className="flex items-center gap-3">
                        {getNextStepIcon(deal.nextStep)}
                        <span className="text-sm text-foreground line-clamp-1 flex-1">
                          {deal.nextStep}
                        </span>
                        {deal.nextStepDate && (
                          <span className={cn(
                            "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs border whitespace-nowrap shrink-0",
                            isDateUrgent(deal.nextStepDate)
                              ? "border-red-200 bg-red-50 text-red-700"
                              : "border-border bg-muted/50 text-muted-foreground"
                          )}>
                            {formatDate(deal.nextStepDate)}
                            {isDateUrgent(deal.nextStepDate) && (
                              <span className="size-1 rounded-full bg-red-500" />
                            )}
                          </span>
                        )}
                      </div>
                    )}
                  </DataTableCell>

                  {/* Qualification Score */}
                  <DataTableCell className="w-28 min-w-28">
                    <QualificationBadge score={deal.overallScore || 0} />
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </table>

          {/* Empty state */}
          {filteredDeals.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Search className="size-12 mb-4 opacity-50" />
              <p className="text-lg font-medium">No deals found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </DataTable>
      </div>
    </div>
  );
}
