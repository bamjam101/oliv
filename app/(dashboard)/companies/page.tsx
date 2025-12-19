"use client";

import { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  Settings2,
  Sparkles,
  Building2,
  TrendingUp,
  TrendingDown,
  Minus,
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
import { useCompaniesStore, type ICPFit, type HypothesisStrength, type EngagementLevel } from "@/lib/stores/companies-store";
import { useViewsStore } from "@/lib/stores/views-store";
import { ViewsDropdown } from "@/components/views-dropdown";

// ICP Fit badge
const ICPFitBadge = ({ fit }: { fit: ICPFit }) => {
  const config = {
    strong: { label: "Strong", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    moderate: { label: "Moderate", color: "bg-amber-100 text-amber-700 border-amber-200" },
    weak: { label: "Weak", color: "bg-red-100 text-red-700 border-red-200" },
  };
  const { label, color } = config[fit];

  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border", color)}>
      {label}
    </span>
  );
};

// Hypothesis Strength badge
const HypothesisBadge = ({ strength }: { strength: HypothesisStrength }) => {
  const config = {
    validated: { label: "Validated", icon: TrendingUp, color: "text-emerald-600" },
    testing: { label: "Testing", icon: Minus, color: "text-amber-600" },
    unvalidated: { label: "Unvalidated", icon: TrendingDown, color: "text-red-600" },
  };
  const { label, icon: Icon, color } = config[strength];

  return (
    <div className="flex items-center gap-2">
      <Icon className={cn("size-4", color)} />
      <span className="text-sm">{label}</span>
    </div>
  );
};

// Engagement indicator
const EngagementIndicator = ({ level }: { level: EngagementLevel }) => {
  const config = {
    high: { bars: 4, color: "bg-emerald-500" },
    medium: { bars: 3, color: "bg-amber-500" },
    low: { bars: 2, color: "bg-red-500" },
    none: { bars: 1, color: "bg-slate-300" },
  };
  const { bars, color } = config[level];

  return (
    <div className="flex items-end gap-0.5 h-4">
      {[1, 2, 3, 4].map((bar) => (
        <div
          key={bar}
          className={cn(
            "w-1.5 rounded-sm transition-colors",
            bar <= bars ? color : "bg-slate-200"
          )}
          style={{ height: `${bar * 25}%` }}
        />
      ))}
    </div>
  );
};

export default function CompaniesPage() {
  const { companies } = useCompaniesStore();
  const { views, activeViewId, setActiveView, togglePinned, reorderViews } = useViewsStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Get company views sorted by order
  const companyViews = useMemo(() =>
    views.filter((v) => v.type === "companies").sort((a, b) => a.order - b.order),
    [views]
  );

  const pinnedViews = useMemo(() =>
    companyViews.filter((v) => v.pinned),
    [companyViews]
  );

  // Get current active view for companies
  const activeView = companyViews.find((v) => v.id === activeViewId) || companyViews[0];

  // Apply filters based on active view and search
  const filteredCompanies = useMemo(() => {
    let result = [...companies];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (company) =>
          company.name.toLowerCase().includes(query) ||
          company.industry.toLowerCase().includes(query)
      );
    }

    // Apply view-specific filters
    if (activeView?.filters) {
      if (activeView.filters.status) {
        result = result.filter((company) => company.status === activeView.filters.status);
      }
    }

    return result;
  }, [companies, searchQuery, activeView]);

  const companyCount = filteredCompanies.length;

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <h1 className="text-xl font-semibold text-foreground">Companies</h1>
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
                <Building2 className="size-4" />
                {view.name}
                {activeViewId === view.id && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-primary-foreground/20">
                    {companyCount}
                  </span>
                )}
              </button>
            ))}

            {/* Views dropdown */}
            <ViewsDropdown
              views={companyViews}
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
          <table className="w-full min-w-[800px]">
            <DataTableHeader>
              <tr>
                <DataTableHead sticky className="w-72 min-w-72">
                  Account
                </DataTableHead>
                <DataTableHead className="w-32 min-w-32">
                  ICP Fit
                </DataTableHead>
                <DataTableHead className="w-40 min-w-40">
                  Hypothesis Strength
                </DataTableHead>
                <DataTableHead className="w-36 min-w-36">
                  Engagement
                </DataTableHead>
              </tr>
            </DataTableHeader>
            <DataTableBody>
              {filteredCompanies.map((company) => (
                <DataTableRow key={company.id}>
                  {/* Account - Sticky */}
                  <DataTableCell sticky className="w-72 min-w-72">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted shrink-0">
                        <Building2 className="size-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">
                          {company.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {company.industry} • {company.size} employees
                        </div>
                      </div>
                    </div>
                  </DataTableCell>

                  {/* ICP Fit */}
                  <DataTableCell className="w-32 min-w-32">
                    <ICPFitBadge fit={company.icpFit} />
                  </DataTableCell>

                  {/* Hypothesis Strength */}
                  <DataTableCell className="w-40 min-w-40">
                    <HypothesisBadge strength={company.hypothesisStrength} />
                  </DataTableCell>

                  {/* Engagement */}
                  <DataTableCell className="w-36 min-w-36">
                    <div className="flex items-center gap-3">
                      <EngagementIndicator level={company.engagement} />
                      <span className="text-sm text-muted-foreground capitalize">
                        {company.engagement}
                      </span>
                    </div>
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </table>

          {/* Empty state */}
          {filteredCompanies.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Building2 className="size-12 mb-4 opacity-50" />
              <p className="text-lg font-medium">No companies found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </DataTable>
      </div>
    </div>
  );
}
