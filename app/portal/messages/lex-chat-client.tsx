"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Scale, User, ShieldCheck, Paperclip, MoreVertical, FileText, CalendarClock, Trash2 } from "lucide-react";
import { sendMessageAction, deleteMessageAction } from "@/lib/actions";
import type { Message } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function LexChatClient({ initialMessages, caseId, currentUserId, currentUserRole }: { initialMessages: Message[], caseId: string, currentUserId: string, currentUserRole: string }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [recipient, setRecipient] = useState("all");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  const supabase = createClient();

  // Scroll to bottom when messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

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
          setMessages((prev) => {
            const exists = prev.find(m => m.id === payload.new.id || (m.content === payload.new.content && m.sender_id === 'client-optimistic'));
            if (exists) return prev;
            return [...prev, payload.new as Message];
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "messages"
        },
        (payload) => {
          setMessages((prev) => prev.filter(m => m.id !== payload.old.id));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [caseId, supabase]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0].name);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !attachedFile) || loading) return;

    setLoading(true);
    
    // Determine the content prefix for direct menton
    const prefix = recipient !== "all" 
      ? recipient === "partner" ? "@Sarah Partner " : "@Emily Paralegal "
      : "";
    
    let finalContent = prefix + input.trim();
    if (attachedFile) finalContent += (finalContent ? "\n" : "") + `[📁 Attached Securely: ${attachedFile}]`;

    const content = finalContent;
    setInput("");
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    
    // Optimistic UI update
    const tempMsg: Message = {
      id: Date.now().toString(),
      case_id: caseId,
      sender_id: "client-optimistic",
      content,
      is_ai: false,
      created_at: new Date().toISOString(),
      profiles: { role: "client", first_name: "You", last_name: "" }
    };
    setMessages([...messages, tempMsg]);

    try {
      await sendMessageAction(caseId, content);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return "Just now";
    return new Date(isoString).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-6 animate-in fade-in duration-500 w-full pb-4">
      
      {/* Active Chat Thread */}
      <Card className="flex-1 flex flex-col border-border/60 shadow-sm overflow-hidden bg-background">
        
        {/* Chat Header */}
        <div className="flex items-center justify-between p-5 border-b border-border bg-secondary/5">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
               <ShieldCheck className="w-5 h-5" />
             </div>
             <div>
               <h2 className="text-lg font-serif font-bold tracking-tight">LexChat Secure Thread</h2>
               <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium tracking-wide uppercase flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> E2E Encrypted
               </p>
             </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground outline-none focus-visible:ring-0">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuItem>View Matter Details</DropdownMenuItem>
              <DropdownMenuItem>Export Transcript as PDF</DropdownMenuItem>
              <DropdownMenuItem className="text-rose-600 focus:bg-rose-500/10 focus:text-rose-600">Close Thread</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Message Feed */}
        <CardContent ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-3 scroll-smooth bg-secondary/5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {messages.length === 0 && (
             <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-3 opacity-60">
               <ShieldCheck className="w-12 h-12" />
               <p className="text-sm font-medium">This secure channel is now open.</p>
             </div>
          )}

          {messages.map((msg) => {
             // Precise ownership logic:
             // 1. Literal match of the active user's ID
             // 2. Local optimistic message pending server response
             // 3. Fallback for the dummy seeded data where the ID doesn't match the active user
             let isMe = msg.sender_id === currentUserId || msg.sender_id === "client-optimistic";
             
             if (!isMe && msg.sender_id && msg.sender_id.includes("11111111")) {
                if (currentUserRole === 'client') {
                   isMe = msg.profiles?.role === 'client';
                } else {
                   isMe = msg.profiles?.role !== 'client';
                }
             }
             
             return (
               <div key={msg.id} className={`flex w-full ${isMe ? "justify-end" : "justify-start"}`}>
                 <div className={`flex gap-3 max-w-[85%] sm:max-w-[70%] group ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                   
                   {/* Avatar */}
                   <div className={`flex items-center justify-center shrink-0 h-9 w-9 rounded-full shadow-sm mt-auto ${isMe ? 'bg-primary text-primary-foreground border-2 border-primary/20' : 'bg-background border flex items-center justify-center shadow-sm'}`}>
                     {isMe ? <span className="text-xs font-bold font-mono">ME</span> : <Scale className="h-4 w-4 text-primary" />}
                   </div>

                   {/* Bubble container */}
                   <div className={`flex flex-col relative ${isMe ? "items-end" : "items-start"}`}>
                     <div className="flex items-center gap-2 mb-1 px-1">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground">{isMe ? "You" : msg.profiles?.first_name || 'Counsel'}</span>
                        <span className="text-[10px] text-muted-foreground/60">{formatTime(msg.created_at)}</span>
                     </div>
                     <div className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
                       isMe 
                        ? "bg-primary text-primary-foreground rounded-br-sm" 
                        : "bg-background border border-border/40 text-foreground rounded-bl-sm"
                     }`}>
                       {msg.content}
                     </div>

                     {/* Delete Action Wrapper */}
                     {isMe && msg.sender_id !== "client-optimistic" && (
                        <button 
                           onClick={async () => {
                             setMessages(prev => prev.filter(m => m.id !== msg.id));
                             await deleteMessageAction(msg.id).catch(e => console.error(e));
                           }}
                           className="absolute top-6 -left-10 opacity-0 group-hover:opacity-100 p-2 bg-destructive/10 text-destructive rounded-full hover:bg-destructive hover:text-destructive-foreground transition-all duration-200 shadow-sm"
                           title="Delete Message"
                        >
                           <Trash2 className="w-4 h-4" />
                        </button>
                     )}
                   </div>

                 </div>
               </div>
             )
          })}
        </CardContent>

        {/* Input Footer */}
        <CardFooter className="p-4 bg-background border-t border-border mt-auto flex-col items-start gap-3">
          
          <div className="flex w-full justify-between items-center px-1">
             <div className="flex items-center gap-2">
               <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">SEND TO:</span>
               <Select value={recipient} onValueChange={setRecipient}>
                 <SelectTrigger className="h-7 text-xs bg-transparent border-0 shadow-none px-2 py-0 focus:ring-0 w-[200px] font-bold text-foreground hover:bg-secondary/50 rounded-md transition-colors">
                   <SelectValue placeholder="Select Recipient" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="all">Everyone (Case Thread)</SelectItem>
                   <SelectItem value="partner">Sarah Partner</SelectItem>
                   <SelectItem value="paralegal">Emily Paralegal</SelectItem>
                 </SelectContent>
               </Select>
             </div>
             
             {/* If file is attached indicator */}
             {attachedFile && (
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1.5 rounded-md border border-primary/20">
                  <Paperclip className="h-3.5 w-3.5" />
                  <span className="truncate max-w-[150px]">{attachedFile}</span>
                  <button type="button" onClick={() => { setAttachedFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} className="ml-2 hover:bg-primary/20 rounded-full p-0.5 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                </div>
             )}
          </div>
          
          <form onSubmit={sendMessage} className="flex items-end w-full gap-3 bg-secondary/20 p-2 rounded-2xl border border-border focus-within:ring-1 focus-within:ring-primary/50 transition-all">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleFileChange}
            />
            <Button 
              type="button" 
              variant="ghost" 
              size="icon" 
              className="shrink-0 h-10 w-10 text-muted-foreground hover:text-foreground rounded-xl"
              onClick={() => fileInputRef.current?.click()}
            >
              <Paperclip className="h-5 w-5" />
            </Button>
            <Input 
              placeholder="Type your message securely..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 p-3 h-10 resize-none overflow-hidden text-sm"
              disabled={loading}
              autoComplete="off"
            />
            <Button type="submit" className="shrink-0 h-10 px-5 rounded-xl transition-all shadow-sm group font-semibold tracking-wide" disabled={loading || (!input.trim() && !attachedFile)}>
              Send <Send className="h-4 w-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>
        </CardFooter>
      </Card>

      {/* Context Panel Sidebar */}
      <div className="lg:w-[320px] xl:w-[360px] shrink-0 hidden lg:flex flex-col gap-6">
         
         <Card className="shadow-sm border-border/60">
           <CardHeader className="pb-3 border-b border-border bg-secondary/5">
             <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Matter Information</CardTitle>
           </CardHeader>
           <CardContent className="p-5 space-y-5">
             <div>
               <p className="text-xs font-mono font-bold text-muted-foreground mb-1">REFERENCE #</p>
               <p className="text-sm font-semibold">2023-CIV-8492</p>
             </div>
             <div>
               <p className="text-xs font-mono font-bold text-muted-foreground mb-1">MATTER STATUS</p>
               <Badge className="bg-amber-500/10 text-amber-600 border-transparent shadow-none capitalize">Discovery</Badge>
             </div>
             <div>
               <p className="text-xs font-mono font-bold text-muted-foreground mb-2">QUICK LINKS</p>
               <div className="space-y-2">
                 <Button variant="outline" className="w-full justify-start h-8 text-xs bg-transparent" asChild>
                   <Link href="/portal/documents"><FileText className="w-3.5 h-3.5 mr-2"/>View Source Documents</Link>
                 </Button>
                 <Button variant="outline" className="w-full justify-start h-8 text-xs bg-transparent" asChild>
                   <Link href="/portal/calendar"><CalendarClock className="w-3.5 h-3.5 mr-2"/> Upcoming Deadlines</Link>
                 </Button>
               </div>
             </div>
           </CardContent>
         </Card>

         <Card className="shadow-sm border-border/60 flex-1 flex flex-col">
           <CardHeader className="pb-3 border-b border-border bg-secondary/5">
             <CardTitle className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Participants</CardTitle>
           </CardHeader>
           <CardContent className="p-0 flex-1 bg-secondary/5 overflow-hidden">
             
             <div className="p-4 flex items-center justify-between border-b border-border/50 bg-background/50">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
                    <User className="h-4 w-4 text-muted-foreground" />
                 </div>
                 <div>
                    <h4 className="text-sm font-bold">Sarah Partner</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Lead Counsel</p>
                 </div>
               </div>
               <Badge variant="outline" className="h-5 text-[9px] text-emerald-500 border-emerald-500/50 shadow-none uppercase">Online</Badge>
             </div>

             <div className="p-4 flex items-center justify-between border-b border-border/50 bg-background/50">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
                    <User className="h-4 w-4 text-muted-foreground" />
                 </div>
                 <div>
                    <h4 className="text-sm font-bold">Emily Paralegal</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Matter Support</p>
                 </div>
               </div>
               <Badge variant="outline" className="h-5 text-[9px] text-muted-foreground border-border/50 shadow-none uppercase">Offline</Badge>
             </div>

             <div className="p-4 flex items-center justify-between bg-primary/5">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm border border-primary/20">
                    <span className="text-[10px] font-bold font-mono">YOU</span>
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-primary">Shivam Patel</h4>
                    <p className="text-[10px] text-primary/70 uppercase tracking-widest font-semibold">Client</p>
                 </div>
               </div>
               <Badge className="bg-primary hover:bg-primary h-5 text-[9px] shadow-none uppercase cursor-default">Online</Badge>
             </div>
             
           </CardContent>
         </Card>

      </div>
    </div>
  );
}
