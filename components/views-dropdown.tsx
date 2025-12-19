"use client";

import { useState, useRef } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
  type DraggableProvided,
  type DraggableStateSnapshot,
} from "@hello-pangea/dnd";
import {
  GripVertical,
  Pin,
  PinOff,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { ViewConfig } from "@/lib/types";
import { createPortal } from "react-dom";

interface ViewsDropdownProps {
  views: ViewConfig[];
  activeViewId: string | null;
  onViewSelect: (viewId: string) => void;
  onTogglePinned: (viewId: string) => void;
  onReorder: (viewIds: string[]) => void;
  onAddView?: () => void;
}

// Draggable item component
function DraggableViewItem({
  view,
  provided,
  snapshot,
  activeViewId,
  onViewClick,
  onTogglePinned,
}: {
  view: ViewConfig;
  provided: DraggableProvided;
  snapshot: DraggableStateSnapshot;
  activeViewId: string | null;
  onViewClick: (viewId: string) => void;
  onTogglePinned: (viewId: string) => void;
}) {
  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      className={cn(
        "flex items-center gap-1 rounded-md p-1.5 transition-colors bg-popover",
        snapshot.isDragging && "shadow-lg ring-1 ring-primary/20",
        activeViewId === view.id && "bg-primary/10"
      )}
      style={{
        ...provided.draggableProps.style,
      }}
    >
      {/* Drag Handle */}
      <div
        {...provided.dragHandleProps}
        className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-muted cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="size-3.5" />
      </div>

      {/* View Name - Clickable to select */}
      <button
        onClick={() => onViewClick(view.id)}
        className={cn(
          "flex-1 text-left text-sm px-1.5 py-1 rounded-md transition-colors hover:bg-muted",
          activeViewId === view.id
            ? "text-primary font-medium"
            : "text-foreground"
        )}
      >
        {view.name}
      </button>

      {/* Pin/Unpin Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onTogglePinned(view.id);
        }}
        className={cn(
          "flex size-7 items-center justify-center rounded-md transition-colors",
          view.pinned
            ? "text-primary hover:bg-primary/10"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
        title={view.pinned ? "Unpin from tabs" : "Pin to tabs"}
      >
        {view.pinned ? (
          <Pin className="size-3.5" />
        ) : (
          <PinOff className="size-3.5" />
        )}
      </button>
    </div>
  );
}

export function ViewsDropdown({
  views,
  activeViewId,
  onViewSelect,
  onTogglePinned,
  onReorder,
  onAddView,
}: ViewsDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(views);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    onReorder(items.map((item) => item.id));
  };

  const handleViewClick = (viewId: string) => {
    onViewSelect(viewId);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Plus className="size-4" />
          <span>Views</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-64 p-0"
        sideOffset={8}
      >
        <div className="p-2 border-b border-border">
          <h4 className="text-sm font-medium text-foreground px-2">
            Manage Views
          </h4>
          <p className="text-xs text-muted-foreground px-2 mt-0.5">
            Drag to reorder, pin to show in tabs
          </p>
        </div>

        <div ref={containerRef}>
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable
              droppableId="views"
              renderClone={(provided, snapshot, rubric) => {
                const view = views[rubric.source.index];
                return (
                  <DraggableViewItem
                    view={view}
                    provided={provided}
                    snapshot={snapshot}
                    activeViewId={activeViewId}
                    onViewClick={handleViewClick}
                    onTogglePinned={onTogglePinned}
                  />
                );
              }}
            >
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="p-1 max-h-[300px] overflow-y-auto"
                >
                  {views.map((view, index) => (
                    <Draggable key={view.id} draggableId={view.id} index={index}>
                      {(provided, snapshot) => (
                        <DraggableViewItem
                          view={view}
                          provided={provided}
                          snapshot={snapshot}
                          activeViewId={activeViewId}
                          onViewClick={handleViewClick}
                          onTogglePinned={onTogglePinned}
                        />
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        {onAddView && (
          <div className="p-2 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
              onClick={onAddView}
            >
              <Plus className="size-4" />
              Create new view
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
