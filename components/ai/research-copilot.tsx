"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, ChevronLeft, Bot, FileText, Send, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ResearchCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "system" | "user" | "assistant", text: string }[]>([
    { role: "system", text: "LexOS Research Copilot is securely connected to your case files and firm precedents. Ask any research question to get cited summarizations." }
  ]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setMessages([...messages, { role: "user", text: query }]);
    setQuery("");
    setIsSearching(true);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant", 
        text: "Based on the firm's knowledge base and recent case files (Smith v. TechCorp), the relevant precedent supports an aggressive discovery timeline. I have cited Exhibit A and B in your Document Vault."
      }]);
      setIsSearching(false);
    }, 1500);
  };

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-12 px-4 shadow-xl z-50 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full border-2 border-indigo-400/50"
      >
        <Sparkles className="h-4 w-4" />
        <span className="font-semibold">Research Copilot</span>
      </Button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-80 sm:w-96 bg-background border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300 transform translate-x-0">
      <div className="p-4 bg-indigo-900 text-white flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <BookOpenIcon className="h-5 w-5" />
          <h3 className="font-bold tracking-tight text-sm">Research Copilot</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-indigo-200 hover:text-white hover:bg-indigo-800 h-8 w-8">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      <div className="p-3 bg-secondary/30 border-b border-border shadow-sm">
        <p className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
          <FileText className="h-3 w-3" /> Connects to Document Vault
        </p>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-indigo-600 text-white" : "bg-secondary text-foreground"}`}>
                {m.role === "user" ? <Search className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className={`p-3 rounded-lg text-sm max-w-[85%] ${m.role === "user" ? "bg-indigo-600 text-white" : "bg-muted"}`}>
                {m.text}
              </div>
            </div>
          ))}
          {isSearching && (
             <div className="flex gap-3">
               <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0 text-muted-foreground animate-pulse">
                <Bot className="h-4 w-4" />
               </div>
               <div className="p-3 bg-muted rounded-lg flex gap-1 items-center">
                 <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                 <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75"></span>
                 <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150"></span>
               </div>
             </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            placeholder="Search precedents or summarize docs..." 
            className="flex-1"
          />
          <Button type="submit" size="icon" className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0">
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
      viewBox="0 24"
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
