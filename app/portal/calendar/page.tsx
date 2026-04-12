import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CalendarDays, MapPin, CheckSquare, Clock, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getHearings, getCases } from "@/lib/data";
import type { Hearing } from "@/lib/data";
import { CreateHearingDialog } from "@/components/portal/create-hearing-dialog";
import { getUserRole } from "@/lib/rbac";
import { AiDisclaimer } from "@/components/ai/ai-disclaimer";

const TYPE_STYLES: Record<string, string> = {
  hearing:    "text-amber-500 border-amber-500 bg-amber-500/10",
  deadline:   "text-rose-500 border-rose-500 bg-rose-500/10",
  deposition: "text-blue-500 border-blue-500 bg-blue-500/10",
  filing:     "text-purple-500 border-purple-500 bg-purple-500/10",
  trial:      "text-rose-600 border-rose-600 bg-rose-600/10",
  other:      "text-muted-foreground border-border",
};

export default async function CalendarPage() {
  const role = await getUserRole();
  const hearings = await getHearings();
  const cases = await getCases();

  const upcoming = hearings.slice(0, 1)[0] as Hearing | undefined;
  const checklistEntries = upcoming?.ai_checklist
    ? Object.entries(upcoming.ai_checklist as Record<string, boolean>)
    : null;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Hearing Hub & Calendar</h2>
          <p className="text-muted-foreground">Upcoming court dates, depositions, and deadlines with AI-generated prep checklists.</p>
        </div>
        {role !== 'client' && <CreateHearingDialog cases={cases} />}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Hearings List */}
        <div className="lg:col-span-7 space-y-4">
          {hearings.length === 0 ? (
            <Card className="border-border">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <AlertCircle className="h-10 w-10 text-muted-foreground mb-4 opacity-40" />
                <p className="font-medium text-muted-foreground">No upcoming hearings scheduled.</p>
                <p className="text-xs text-muted-foreground mt-1">Events will appear here when added to this matter.</p>
              </CardContent>
            </Card>
          ) : (
            hearings.map((hearing: Hearing, i) => {
              const date = new Date(hearing.scheduled_at);
              const isNext = i === 0;
              return (
                <Card key={hearing.id} className={`border-border ${!isNext ? "opacity-70" : ""}`}>
                  <CardContent className="p-0">
                    <div className="p-6 flex flex-col md:flex-row gap-6">
                      <div className={`shrink-0 flex flex-col items-center justify-center rounded-lg h-24 w-24 shadow-sm border border-border ${isNext ? "bg-primary text-primary-foreground" : "bg-background"}`}>
                        <span className="text-xs font-bold tracking-widest uppercase opacity-70">
                          {date.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        <span className="text-4xl font-serif font-bold">{date.getDate()}</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap justify-between items-start gap-2">
                          <h3 className="font-serif text-xl font-bold">{hearing.title}</h3>
                          <Badge variant="outline" className={`text-[10px] capitalize ${TYPE_STYLES[hearing.type] ?? TYPE_STYLES.other}`}>
                            {hearing.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                        {hearing.location && (
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            {hearing.location}
                          </div>
                        )}
                        {hearing.notes && (
                          <p className="text-sm text-muted-foreground leading-relaxed pt-1">{hearing.notes}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* AI Prep Checklist */}
        <div className="lg:col-span-5">
          <Card className="border-primary/20 bg-primary/5 sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-primary" /> AI Prep Checklist
              </CardTitle>
              <CardDescription>
                {upcoming
                  ? `Auto-generated tasks for your upcoming ${upcoming.type} on ${new Date(upcoming.scheduled_at).toLocaleDateString()}.`
                  : "No upcoming events — add a hearing to get AI prep tasks."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {checklistEntries && checklistEntries.length > 0 ? (
                <div className="space-y-3">
                  {checklistEntries.map(([task, done]) => (
                    <label key={task} className="flex items-start gap-3 p-3 bg-background rounded-md border border-border/50 shadow-sm cursor-pointer hover:border-primary transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked={done}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        readOnly
                      />
                      <span className="text-sm font-medium leading-relaxed">{task}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {["Review case file and recent motions.", "Confirm attendance and virtual meeting link.", "Prepare any required exhibits or affidavits."].map(task => (
                    <label key={task} className="flex items-start gap-3 p-3 bg-background rounded-md border border-border/50 shadow-sm cursor-pointer hover:border-primary transition-colors">
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded" readOnly />
                      <span className="text-sm font-medium leading-relaxed">{task}</span>
                    </label>
                  ))}
                </div>
              )}
              <AiDisclaimer variant="minimal" className="mt-4" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
