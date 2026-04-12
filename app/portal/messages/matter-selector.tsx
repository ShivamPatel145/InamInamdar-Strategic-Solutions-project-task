"use client";

import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Case } from "@/lib/data";

export function MatterSelector({ cases, currentCaseId }: { cases: Case[], currentCaseId: string }) {
  const router = useRouter();

  return (
    <div className="w-full mb-4 flex items-center justify-end animate-in fade-in">
       <div className="flex items-center gap-3 bg-background border border-border/50 p-1.5 pl-4 rounded-xl shadow-sm">
         <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Matter Context:</span>
         <Select value={currentCaseId} onValueChange={(val) => router.push(`/portal/messages?caseId=${val}`)}>
           <SelectTrigger className="h-8 text-xs bg-secondary/20 hover:bg-secondary/40 transition-colors border-0 shadow-none w-[320px] font-bold text-foreground rounded-md">
             <SelectValue placeholder="Select Matter" />
           </SelectTrigger>
           <SelectContent>
             {cases.map((c) => (
               <SelectItem key={c.id} value={c.id} className="text-xs font-medium cursor-pointer">
                 <span className="font-mono opacity-60 mr-2">{c.case_number}</span> 
                 {c.title}
               </SelectItem>
             ))}
           </SelectContent>
         </Select>
       </div>
    </div>
  );
}
