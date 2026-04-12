import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Brain, Users, ArrowRightCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getLeads } from "@/lib/data";
import type { Lead } from "@/lib/data";

const PIPELINE_STAGES: Lead["status"][] = ["new", "contacted", "qualified", "proposal", "engaged"];

const SCORE_STYLE = (score: number | null) => {
  if (!score) return "text-muted-foreground border-border";
  if (score >= 80) return "bg-primary/10 text-primary border-primary/20";
  if (score >= 50) return "text-blue-500 border-blue-500 bg-blue-500/10";
  return "text-muted-foreground border-border";
};

const PRIORITY_LABEL = (score: number | null) => {
  if (!score) return { label: "Unscored", color: "text-muted-foreground" };
  if (score >= 80) return { label: "High Priority", color: "text-rose-500" };
  if (score >= 50) return { label: "Standard Review", color: "text-muted-foreground" };
  return { label: "Auto-Reject", color: "text-muted-foreground" };
};

export default async function CRMPage() {
  const leads = await getLeads();
  const openLeads = leads.filter(l => l.status !== "lost");
  const grouped = PIPELINE_STAGES.reduce<Record<string, Lead[]>>((acc, stage) => {
    acc[stage] = leads.filter(l => l.status === stage);
    return acc;
  }, {});

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Lead Pipeline CRM & QualifyAI</h2>
        <p className="text-muted-foreground">Manage prospective clients with automated AI triage scoring.</p>
      </div>

      {/* QualifyAI Triage */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" /> QualifyAI Triage
            <Badge variant="outline" className="ml-2 text-xs">{leads.length} leads</Badge>
          </CardTitle>
          <CardDescription>
            Inquiries scored automatically based on urgency, matter type, and jurisdictional fit.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border/60 rounded-xl">
              <AlertCircle className="h-8 w-8 text-muted-foreground mb-3 opacity-40" />
              <p className="text-sm font-medium text-muted-foreground">No leads yet.</p>
              <p className="text-xs text-muted-foreground mt-1">Leads will appear here from the Free Case Evaluation funnel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {leads.slice(0, 6).map((lead: Lead) => {
                const priority = PRIORITY_LABEL(lead.lead_score);
                return (
                  <div key={lead.id} className={`border border-border/80 rounded-xl p-4 bg-background shadow-sm hover:shadow-md transition-shadow ${lead.status === "lost" ? "opacity-50" : ""}`}>
                    <div className="flex justify-between items-start mb-3">
                      <Badge variant="outline" className={`text-[10px] ${SCORE_STYLE(lead.lead_score)}`}>
                        Score: {lead.lead_score ?? "N/A"}/100
                      </Badge>
                      <span className={`text-xs font-bold tracking-widest uppercase ${priority.color}`}>
                        {priority.label}
                      </span>
                    </div>
                    <h4 className="font-bold text-foreground">{lead.name}</h4>
                    <p className="text-sm text-muted-foreground mb-3 mt-1">{lead.practice_area ?? "General"}</p>
                    {lead.ai_summary && (
                      <div className="text-xs text-muted-foreground bg-secondary/20 p-3 rounded-md mb-3 border border-border/50">
                        <strong className="text-foreground">AI:</strong> {lead.ai_summary}
                      </div>
                    )}
                    <button className="text-xs font-semibold bg-foreground text-background px-3 py-1.5 rounded-md hover:bg-primary w-full transition-colors flex items-center justify-center gap-1.5">
                      Review Lead <ArrowRightCircle className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pipeline Kanban */}
      <div>
        <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
          <Users className="h-5 w-5" /> Engagement Pipeline
          <Badge variant="outline" className="text-xs">{openLeads.length} open</Badge>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-secondary/10 p-4 rounded-xl border border-border">
          {PIPELINE_STAGES.map((stage) => (
            <div key={stage} className="min-h-[150px] border-r border-border/50 last:border-0 pr-3 last:pr-0">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-xs tracking-widest uppercase text-muted-foreground capitalize">{stage}</h4>
                <span className="text-[10px] bg-secondary rounded-full px-1 py-0.5 text-muted-foreground font-bold">
                  {grouped[stage]?.length ?? 0}
                </span>
              </div>
              <div className="space-y-2">
                {(grouped[stage] ?? []).map(lead => (
                  <Card key={lead.id} className="p-2 border-border/60 cursor-pointer hover:border-primary transition-colors">
                    <p className="text-xs font-bold leading-snug">{lead.name}</p>
                    {lead.lead_score !== null && (
                      <p className="text-[10px] text-muted-foreground">Score: {lead.lead_score}</p>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
