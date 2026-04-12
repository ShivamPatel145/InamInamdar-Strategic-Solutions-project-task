import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderKanban, Activity, History, AlignLeft, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseStatusBadge, CasePriorityIndicator } from "@/components/portal/case-badges";
import { CaseBoard } from "@/components/portal/case-board";
import { CreateCaseDialog } from "@/components/portal/create-case-dialog";
import { getCases } from "@/lib/data";
import type { Case, CaseStatus } from "@/lib/data";
import { getUserRole } from "@/lib/rbac";

const KANBAN_COLUMNS: { status: CaseStatus; label: string }[] = [
  { status: "intake",     label: "Intake" },
  { status: "discovery",  label: "Discovery" },
  { status: "litigation", label: "Litigation" },
  { status: "closed",     label: "Closed" },
];

export default async function CasesPage() {
  const [cases, role] = await Promise.all([getCases(), getUserRole()]);
  const isFirmUser = role === "admin" || role === "lawyer" || role === "junior_lawyer";

  const grouped = KANBAN_COLUMNS.reduce<Record<CaseStatus, Case[]>>((acc, col) => {
    acc[col.status] = cases.filter(c => c.status === col.status);
    return acc;
  }, {} as Record<CaseStatus, Case[]>);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Case Tracking & Management</h2>
          <p className="text-muted-foreground">Monitor the lifecycle and real-time activity of your legal matters.</p>
        </div>
        {isFirmUser && (
          <CreateCaseDialog />
        )}
      </div>

      {/* Live Kanban Board */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-primary" /> Active Pipeline
            <Badge variant="outline" className="ml-2 text-xs">{cases.length} matters</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {cases.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FolderKanban className="h-10 w-10 text-muted-foreground mb-4 opacity-40" />
              <p className="text-muted-foreground font-medium">No active matters found.</p>
              <p className="text-xs text-muted-foreground mt-1">Cases will appear here once created in the system.</p>
            </div>
          ) : (
            <CaseBoard initialCases={cases} />
          )}
        </CardContent>
      </Card>

      {/* Recent Cases List View */}
      {cases.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5 text-primary" /> Recent Matters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cases.slice(0, 5).map((c, i) => (
                  <div key={c.id} className="relative pl-6">
                    <div className={`absolute w-3 h-3 rounded-full -left-[6px] top-1 border-2 border-background ${i === 0 ? "bg-primary" : "bg-secondary"}`}></div>
                    {i < cases.length - 1 && <div className="absolute left-[0px] top-4 bottom-0 w-[1px] bg-border/50"></div>}
                    <p className="font-bold text-sm">{c.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {c.case_number} · {c.practice_area ?? "General"} · {new Date(c.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" /> Matter Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {KANBAN_COLUMNS.map(col => (
                  <div key={col.status} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <CaseStatusBadge status={col.status} />
                    <span className="text-sm font-bold">{grouped[col.status]?.length ?? 0} matters</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium text-muted-foreground">Total Active</span>
                  <span className="text-sm font-bold">{cases.filter(c => c.status !== "closed" && c.status !== "archived").length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
