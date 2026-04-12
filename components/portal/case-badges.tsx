import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CaseStatus, CasePriority } from "@/lib/data";

const STATUS_MAP: Record<CaseStatus, { label: string; className: string }> = {
  intake:     { label: "Intake",      className: "bg-blue-500/10   text-blue-500   border-blue-500/20"   },
  discovery:  { label: "Discovery",   className: "bg-amber-500/10  text-amber-500  border-amber-500/20"  },
  litigation: { label: "Litigation",  className: "bg-rose-500/10   text-rose-500   border-rose-500/20"   },
  settlement: { label: "Settlement",  className: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
  closed:     { label: "Closed",      className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  archived:   { label: "Archived",    className: "bg-secondary      text-muted-foreground border-border"  },
};

const PRIORITY_MAP: Record<CasePriority, { label: string; className: string }> = {
  low:    { label: "Low",    className: "text-muted-foreground" },
  medium: { label: "Medium", className: "text-amber-500"        },
  high:   { label: "High",   className: "text-orange-500"       },
  urgent: { label: "Urgent", className: "text-rose-500 font-bold" },
};

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  const { label, className } = STATUS_MAP[status] ?? STATUS_MAP.intake;
  return (
    <Badge variant="outline" className={cn("text-[10px] font-semibold", className)}>
      {label}
    </Badge>
  );
}

export function CasePriorityIndicator({ priority }: { priority: CasePriority }) {
  const { label, className } = PRIORITY_MAP[priority] ?? PRIORITY_MAP.medium;
  return <span className={cn("text-xs font-semibold tracking-widest uppercase", className)}>{label}</span>;
}
