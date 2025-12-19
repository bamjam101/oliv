"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Bell, PenSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="min-h-screen bg-background">
        <AppSidebar />

        {/* Main content area */}
        <div className="ml-16 min-h-screen flex flex-col">
          {/* Global header with controls */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-end gap-2 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 px-6">
            {/* Quick actions */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <PenSquare className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Quick Note</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 rounded-full"
                >
                  <Sparkles className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>AI Assistant</TooltipContent>
            </Tooltip>

            {/* User avatar */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex items-center">
                  <Avatar className="size-9 ring-2 ring-primary/10">
                    <AvatarImage src="/avatars/user.jpg" alt="User" />
                    <AvatarFallback className="bg-linear-to-br from-primary/80 to-primary text-primary-foreground text-xs font-medium">
                      D
                    </AvatarFallback>
                  </Avatar>
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <div className="flex flex-col">
                  <span className="font-medium">Demo User</span>
                  <span className="text-xs text-muted-foreground">demo@oliv.ai</span>
                </div>
              </TooltipContent>
            </Tooltip>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-hidden">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
