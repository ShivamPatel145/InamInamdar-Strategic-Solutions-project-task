"use client";

import { useState } from "react";
import { Case, CaseStatus } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CasePriorityIndicator, CaseStatusBadge } from "@/components/portal/case-badges";
import { updateCaseStatus } from "@/lib/actions";

const KANBAN_COLUMNS: { status: CaseStatus; label: string }[] = [
  { status: "intake",     label: "Intake" },
  { status: "discovery",  label: "Discovery" },
  { status: "litigation", label: "Litigation" },
  { status: "closed",     label: "Closed" },
];

export function CaseBoard({ initialCases }: { initialCases: Case[] }) {
  const [cases, setCases] = useState<Case[]>(initialCases);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const grouped = KANBAN_COLUMNS.reduce<Record<CaseStatus, Case[]>>((acc, col) => {
    acc[col.status] = cases.filter(c => c.status === col.status);
    return acc;
  }, {} as Record<CaseStatus, Case[]>);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e: React.DragEvent, status: CaseStatus) => {
    e.preventDefault();
    if (!draggedId) return;

    // Optimistic update
    setCases(prev => 
      prev.map(c => c.id === draggedId ? { ...c, status } : c)
    );
    setDraggedId(null);

    // Persist to server
    try {
      await updateCaseStatus(draggedId, status);
    } catch (err) {
      console.error(err);
      // Revert if error
      setCases(initialCases); 
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-secondary/10 p-4 rounded-xl border border-border">
      {KANBAN_COLUMNS.map((col) => (
        <div 
          key={col.status} 
          className="min-h-[200px] border-r border-border/50 last:border-0 pr-4 last:pr-0 transition-colors"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, col.status)}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-xs tracking-widest uppercase text-muted-foreground">{col.label}</h4>
            <span className="text-[10px] font-bold bg-secondary rounded-full px-1.5 py-0.5 text-muted-foreground">
              {grouped[col.status]?.length ?? 0}
            </span>
          </div>
          <div className="space-y-3">
            {(grouped[col.status] ?? []).map(c => (
              <Card 
                key={c.id} 
                draggable
                onDragStart={(e) => handleDragStart(e, c.id)}
                className={`p-3 border-border/60 shadow-sm cursor-grab active:cursor-grabbing hover:border-primary hover:shadow-md transition-all ${draggedId === c.id ? "opacity-50" : ""}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-[10px] font-mono">{c.case_number}</Badge>
                  <CasePriorityIndicator priority={c.priority} />
                </div>
                <p className="text-sm font-bold leading-snug">{c.title}</p>
                {c.practice_area && (
                  <p className="text-xs text-muted-foreground mt-1">{c.practice_area}</p>
                )}
                <div className="mt-2">
                  <CaseStatusBadge status={c.status} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
