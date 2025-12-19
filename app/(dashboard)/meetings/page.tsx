"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Users,
  FileText,
  Plus,
  Search,
  Sparkles,
  Video,
  SlidersHorizontal,
  Settings2,
  Upload,
  Mic,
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
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useMeetingsStore } from "@/lib/stores/meetings-store";
import { useDealsStore } from "@/lib/stores/deals-store";
import { useViewsStore } from "@/lib/stores/views-store";
import { ViewsDropdown } from "@/components/views-dropdown";

// Format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

export default function MeetingsPage() {
  const { meetings } = useMeetingsStore();
  const { deals } = useDealsStore();
  const { views, activeViewId, setActiveView, togglePinned, reorderViews } = useViewsStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  // Get meeting views sorted by order
  const meetingViews = useMemo(() =>
    views.filter((v) => v.type === "meetings").sort((a, b) => a.order - b.order),
    [views]
  );

  const pinnedViews = useMemo(() =>
    meetingViews.filter((v) => v.pinned),
    [meetingViews]
  );

  // Get current active view for meetings
  const activeView = meetingViews.find((v) => v.id === activeViewId) || meetingViews[0];

  // Apply filters based on active view and search
  const filteredMeetings = useMemo(() => {
    let result = [...meetings];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (meeting) =>
          meeting.title.toLowerCase().includes(query) ||
          meeting.attendees.some((a) => a.toLowerCase().includes(query))
      );
    }

    // Sort by date descending
    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return result;
  }, [meetings, searchQuery, activeView]);

  const meetingCount = filteredMeetings.length;

  const getDealName = (dealId?: string) => {
    if (!dealId) return null;
    const deal = deals.find((d) => d.id === dealId);
    return deal?.name;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <h1 className="text-xl font-semibold text-foreground">Meetings</h1>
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
                <Calendar className="size-4" />
                {view.name}
                {activeViewId === view.id && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-primary-foreground/20">
                    {meetingCount}
                  </span>
                )}
              </button>
            ))}

            {/* Views dropdown */}
            <ViewsDropdown
              views={meetingViews}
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
          <table className="w-full min-w-[900px]">
            <DataTableHeader>
              <tr>
                <DataTableHead sticky className="w-72 min-w-72">
                  Meeting
                </DataTableHead>
                <DataTableHead className="w-24 min-w-24">
                  Duration
                </DataTableHead>
                <DataTableHead className="w-48 min-w-48">
                  Meeting with
                </DataTableHead>
                <DataTableHead className="w-56 min-w-56">
                  Next Step
                </DataTableHead>
                <DataTableHead className="min-w-72">
                  AI Summary
                </DataTableHead>
              </tr>
            </DataTableHeader>
            <DataTableBody>
              {filteredMeetings.map((meeting) => {
                const dealName = getDealName(meeting.dealId);
                return (
                  <DataTableRow key={meeting.id}>
                    {/* Meeting - Sticky */}
                    <DataTableCell sticky className="w-72 min-w-72">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-foreground">
                          {meeting.title}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="size-3" />
                          {formatDate(meeting.date)}
                          {dealName && (
                            <>
                              <span className="text-muted-foreground/50">•</span>
                              <Link
                                href={`/deals/${meeting.dealId}`}
                                className="text-primary hover:underline"
                              >
                                {dealName}
                              </Link>
                            </>
                          )}
                        </div>
                      </div>
                    </DataTableCell>

                    {/* Duration */}
                    <DataTableCell className="w-24 min-w-24">
                      <div className="flex items-center gap-1.5">
                        <Clock className="size-3.5 text-muted-foreground" />
                        <span className="text-sm">{meeting.duration} min</span>
                      </div>
                    </DataTableCell>

                    {/* Meeting with */}
                    <DataTableCell className="w-48 min-w-48">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {meeting.attendees.slice(0, 3).map((attendee, i) => (
                            <div
                              key={i}
                              className="flex size-7 items-center justify-center rounded-full bg-muted border-2 border-background text-xs font-medium"
                            >
                              {attendee.charAt(0)}
                            </div>
                          ))}
                          {meeting.attendees.length > 3 && (
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 border-2 border-background text-xs font-medium text-primary">
                              +{meeting.attendees.length - 3}
                            </div>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground truncate">
                          {meeting.attendees[0]}
                          {meeting.attendees.length > 1 && ` +${meeting.attendees.length - 1}`}
                        </span>
                      </div>
                    </DataTableCell>

                    {/* Next Step */}
                    <DataTableCell className="w-56 min-w-56">
                      {meeting.nextSteps && meeting.nextSteps.length > 0 ? (
                        <span className="text-sm text-foreground line-clamp-2">
                          {meeting.nextSteps[0]}
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground italic">
                          No next steps
                        </span>
                      )}
                    </DataTableCell>

                    {/* AI Summary */}
                    <DataTableCell className="min-w-72">
                      {meeting.summary ? (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {meeting.summary}
                        </p>
                      ) : meeting.transcript ? (
                        <Badge variant="outline" className="gap-1 text-primary border-primary/30">
                          <Sparkles className="size-3" />
                          Ready to analyze
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground italic">
                          No transcript
                        </span>
                      )}
                    </DataTableCell>
                  </DataTableRow>
                );
              })}
            </DataTableBody>
          </table>

          {/* Empty state */}
          {filteredMeetings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Video className="size-12 mb-4 opacity-50" />
              <p className="text-lg font-medium">No meetings found</p>
              <p className="text-sm">Add a meeting to start extracting insights</p>
            </div>
          )}
        </DataTable>
      </div>

      {/* Add Meeting Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 size-14 rounded-full shadow-lg"
            size="icon"
          >
            <Plus className="size-6" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Meeting</DialogTitle>
            <DialogDescription>
              Upload a transcript or recording to extract MEDDIC insights
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Meeting Title</Label>
                <Input placeholder="e.g., Discovery Call with Acme Corp" />
              </div>
              <div className="space-y-2">
                <Label>Associated Deal</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a deal" />
                  </SelectTrigger>
                  <SelectContent>
                    {deals.map((deal) => (
                      <SelectItem key={deal.id} value={deal.id}>
                        {deal.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Duration (min)</Label>
                <Input type="number" placeholder="45" />
              </div>
              <div className="space-y-2">
                <Label>Meeting Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="discovery">Discovery</SelectItem>
                    <SelectItem value="demo">Demo</SelectItem>
                    <SelectItem value="negotiation">Negotiation</SelectItem>
                    <SelectItem value="follow_up">Follow-up</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Transcript Upload */}
            <div className="space-y-3">
              <Label>Transcript or Recording</Label>
              <div className="grid gap-3 md:grid-cols-2">
                <Card className="border-dashed cursor-pointer hover:border-primary hover:bg-accent/50 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <Upload className="size-8 text-muted-foreground mb-2" />
                    <span className="text-sm font-medium">Upload File</span>
                    <span className="text-xs text-muted-foreground">
                      .txt, .vtt, .srt, .mp3
                    </span>
                  </CardContent>
                </Card>
                <Card className="border-dashed cursor-pointer hover:border-primary hover:bg-accent/50 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <Mic className="size-8 text-muted-foreground mb-2" />
                    <span className="text-sm font-medium">Paste Transcript</span>
                    <span className="text-xs text-muted-foreground">
                      Copy from Zoom, Teams, etc.
                    </span>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Meeting Transcript</Label>
              <Textarea
                placeholder="Paste your meeting transcript here... AI will analyze it for MEDDIC insights."
                className="min-h-[150px] font-mono text-sm"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="gap-2">
              <Sparkles className="size-4" />
              Analyze with AI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
