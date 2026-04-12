"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Bot, FileText, Send, Sparkles } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

export function ResearchCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ai/research" }),
  });

  const isLoading = status === "streaming" || status === "submitted";

  // Auto scroll to bottom
  useEffect(() => {
    const scrollContainer = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]') as HTMLElement;
    if (scrollContainer) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  const getMessageText = (message: typeof messages[0]) => {
    return message.parts
      ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("") || "";
  };

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-12 px-4 shadow-xl z-50 flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full border-2 border-primary/50"
      >
        <Sparkles className="h-4 w-4" />
        <span className="font-semibold">Research Copilot</span>
      </Button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-80 sm:w-96 bg-background border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300 transform translate-x-0">
      <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between shadow-md shrink-0">
        <div className="flex items-center gap-2">
          <BookOpenIcon className="h-5 w-5" />
          <h3 className="font-bold tracking-tight text-sm">Research Copilot</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/20 h-8 w-8">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      <div className="p-3 bg-secondary/30 border-b border-border shadow-sm shrink-0">
        <p className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
          <FileText className="h-3 w-3" /> Connects to Document Vault
        </p>
      </div>

      <ScrollArea className="flex-1 min-h-0" ref={scrollAreaRef}>
        <div className="p-4 space-y-4">
          
          {messages.length === 0 && (
            <div className={`flex gap-3`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 bg-secondary text-foreground`}>
                <Bot className="h-4 w-4" />
              </div>
              <div className={`p-3 rounded-lg text-sm max-w-[85%] whitespace-pre-wrap bg-muted`}>
                LexOS Research Copilot is securely connected to your case files and firm precedents. Ask any research question to get cited summarizations.
              </div>
            </div>
          )}

          {messages.map((m) => {
            const text = getMessageText(m);
            return (
              <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                  {m.role === "user" ? <Search className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`p-3 rounded-lg text-sm max-w-[85%] whitespace-pre-wrap ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                  {text}
                </div>
              </div>
            );
          })}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex gap-3">
               <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary animate-pulse">
                <Bot className="h-4 w-4" />
               </div>
               <div className="p-3 bg-muted rounded-lg flex gap-1 items-center">
                 <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                 <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                 <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
               </div>
             </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Search precedents or summarize docs..." 
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

function BookOpenIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
