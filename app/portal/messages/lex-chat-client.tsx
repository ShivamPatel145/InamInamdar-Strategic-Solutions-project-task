"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Scale, User, ShieldAlert } from "lucide-react";
import { AiDisclaimer } from "@/components/ai/ai-disclaimer";
import { sendMessageAction } from "@/lib/actions";
import type { Message } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";

export function LexChatClient({ initialMessages, caseId }: { initialMessages: Message[], caseId: string }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase.channel(`messages:${caseId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `case_id=eq.${caseId}`
        },
        (payload) => {
          // If the message is already in our optimistic state, we skip it
          setMessages((prev) => {
            const exists = prev.find(m => m.id === payload.new.id || m.content === payload.new.content && m.sender_id === 'client-optimistic');
            if (exists) return prev;
            return [...prev, payload.new as Message];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [caseId, supabase]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    const content = input;
    setInput("");
    
    // Optimistic UI
    const tempMsg: Message = {
      id: Date.now().toString(),
      case_id: caseId,
      sender_id: "client-optimistic",
      content,
      is_ai: false,
      created_at: new Date().toISOString(),
      profiles: { role: "client", first_name: "Me", last_name: "" }
    };
    setMessages([...messages, tempMsg]);

    try {
      await sendMessageAction(caseId, content);
      // Real mutation triggers revalidatePath which refreshes the server wrapper
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">LexChat Secure Messaging</h2>
          <p className="text-muted-foreground text-sm">End-to-End Encrypted Communications.</p>
        </div>
      </div>

      <Card className="flex-1 flex flex-col border-border/60 shadow-sm overflow-hidden bg-background">
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {messages.map((msg) => {
             const isClient = msg.profiles?.role === "client" || msg.sender_id === "client-optimistic";
             return (
               <div key={msg.id} className={`flex ${isClient ? "justify-end" : "justify-start"}`}>
                 <div className={`flex gap-3 max-w-[80%] ${isClient ? "flex-row-reverse" : "flex-row"}`}>
                   <div className={`flex items-center justify-center shrink-0 h-10 w-10 rounded-full border border-border/50 shadow-sm ${isClient ? 'bg-secondary' : 'bg-primary text-primary-foreground'}`}>
                     {isClient ? <User className="h-5 w-5" /> : <Scale className="h-5 w-5" />}
                   </div>
                   <div className={`px-4 py-3 rounded-2xl ${
                     isClient 
                      ? "bg-foreground text-background rounded-tr-sm" 
                      : "bg-primary text-primary-foreground rounded-tl-sm shadow-md"
                   }`}>
                     <p className="text-sm leading-relaxed">{msg.content}</p>
                     <p className="text-[10px] opacity-70 mt-1 uppercase tracking-wider">{msg.profiles?.first_name || 'Lawyer'}</p>
                   </div>
                 </div>
               </div>
             )
          })}
        </CardContent>
        <CardFooter className="p-4 bg-secondary/10 border-t border-border mt-auto">
          <form onSubmit={sendMessage} className="flex w-full gap-3">
            <Input 
              placeholder="Message your attorney securely..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-background"
              disabled={loading}
            />
            <Button type="submit" size="icon" className="shrink-0" disabled={loading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
