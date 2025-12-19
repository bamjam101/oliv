"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Loader2,
  MessageSquare,
  RotateCcw,
  CheckCircle2,
  Circle,
  ChevronRight,
  BrainCircuit,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAnalystStore, quickQuestions } from "@/lib/stores/analyst-store";
import { generateAIResponse } from "@/lib/ai-responses";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ReasoningDisplay() {
  const { currentReasoning, isProcessing } = useAnalystStore();

  if (!isProcessing && currentReasoning.length === 0) return null;

  return (
    <div className="flex gap-3 mb-4">
      <Avatar className="size-8 shrink-0">
        <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs">
          <Sparkles className="size-4" />
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2 text-sm font-medium">
          <BrainCircuit className="size-4 text-primary animate-pulse" />
          Thinking...
        </div>
        <div className="p-4 rounded-lg bg-muted/50 space-y-2">
          {currentReasoning.map((step, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 text-sm transition-all duration-300 ${
                step.status === "pending"
                  ? "text-muted-foreground opacity-50"
                  : step.status === "processing"
                  ? "text-foreground"
                  : "text-foreground"
              }`}
            >
              {step.status === "complete" ? (
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
              ) : step.status === "processing" ? (
                <Loader2 className="size-4 text-primary animate-spin shrink-0" />
              ) : (
                <Circle className="size-4 text-muted-foreground shrink-0" />
              )}
              <span className="font-medium">{step.title}</span>
              <span className="text-muted-foreground">—</span>
              <span className="text-muted-foreground">{step.content}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: { role: string; content: string; timestamp: string } }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <Avatar className="size-8 shrink-0">
        <AvatarFallback
          className={
            isUser
              ? "bg-gradient-to-br from-emerald-400 to-cyan-500 text-white text-xs"
              : "bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs"
          }
        >
          {isUser ? "SC" : <Sparkles className="size-4" />}
        </AvatarFallback>
      </Avatar>
      <div
        className={`flex-1 max-w-[85%] ${isUser ? "flex flex-col items-end" : ""}`}
      >
        <div
          className={`p-4 rounded-lg ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-muted/50 prose prose-sm dark:prose-invert max-w-none"
          }`}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 className="text-base font-semibold mt-4 mb-2 first:mt-0">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-sm font-semibold mt-3 mb-1">{children}</h3>
                ),
                p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                ul: ({ children }) => (
                  <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>
                ),
                li: ({ children }) => <li className="text-sm">{children}</li>,
                strong: ({ children }) => (
                  <strong className="font-semibold">{children}</strong>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto my-4 rounded-lg border border-border">
                    <table className="w-full text-sm">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-muted/70 border-b border-border">{children}</thead>
                ),
                tbody: ({ children }) => (
                  <tbody className="divide-y divide-border/50">{children}</tbody>
                ),
                tr: ({ children }) => (
                  <tr className="hover:bg-muted/30 transition-colors">{children}</tr>
                ),
                th: ({ children }) => (
                  <th className="px-4 py-2.5 text-left font-medium text-foreground">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="px-4 py-2.5 text-muted-foreground">{children}</td>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          )}
        </div>
        <span className="text-xs text-muted-foreground mt-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}

export default function AnalystPage() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    isProcessing,
    currentReasoning,
    addMessage,
    setProcessing,
    setReasoning,
    updateReasoningStep,
    clearMessages,
  } = useAnalystStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentReasoning]);

  const handleSubmit = async (question: string) => {
    if (!question.trim() || isProcessing) return;

    // Add user message
    addMessage({ role: "user", content: question });
    setInput("");
    setProcessing(true);

    // Generate AI response
    const response = await generateAIResponse(question);

    // Set initial reasoning steps
    setReasoning(response.reasoning);

    // Animate through reasoning steps
    for (let i = 0; i < response.reasoning.length; i++) {
      updateReasoningStep(i, "processing");
      await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 400));
      updateReasoningStep(i, "complete");
    }

    // Small delay before showing answer
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Add AI response
    addMessage({
      role: "assistant",
      content: response.answer,
      reasoning: response.reasoning.map((r) => ({ ...r, status: "complete" as const })),
    });

    setReasoning([]);
    setProcessing(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="p-6 pb-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <BrainCircuit className="size-6 text-primary" />
              AI Analyst
            </h1>
            <p className="text-muted-foreground">
              Ask questions about your pipeline, deals, and MEDDIC scores
            </p>
          </div>
          {messages.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearMessages}>
              <RotateCcw className="mr-2 size-4" />
              Clear Chat
            </Button>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <ScrollArea className="flex-1 p-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-center space-y-6 max-w-2xl">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-gradient-to-br from-violet-500/10 to-indigo-600/10">
                  <Sparkles className="size-12 text-primary" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  Revenue Intelligence at Your Fingertips
                </h2>
                <p className="text-muted-foreground">
                  Ask me anything about your deals, pipeline health, MEDDIC
                  qualification, or coaching opportunities. I analyze your data
                  in real-time.
                </p>
              </div>

              {/* Quick Questions */}
              <div className="space-y-3">
                <div className="text-sm font-medium text-muted-foreground">
                  Quick Questions
                </div>
                <div className="grid gap-2 md:grid-cols-2">
                  {quickQuestions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => handleSubmit(q.text)}
                      className="flex items-center gap-2 p-3 text-left text-sm rounded-lg border bg-card hover:bg-accent hover:border-primary/50 transition-colors group"
                    >
                      <MessageSquare className="size-4 text-muted-foreground group-hover:text-primary shrink-0" />
                      <span className="line-clamp-1">{q.text}</span>
                      <ChevronRight className="size-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 max-w-4xl mx-auto">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <ReasoningDisplay />
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t bg-background">
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(input);
            }}
            className="flex gap-2"
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your deals, pipeline, or MEDDIC scores..."
              className="min-h-[56px] max-h-32 resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(input);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              className="size-14 shrink-0"
              disabled={!input.trim() || isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <Send className="size-5" />
              )}
            </Button>
          </form>
          <div className="flex items-center justify-center mt-2 text-xs text-muted-foreground">
            <Sparkles className="size-3 mr-1" />
            AI analyzes your deals, meetings, and MEDDIC scores in real-time
          </div>
        </div>
      </div>
    </div>
  );
}
