import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CalendarDays, MapPin, CheckSquare, Clock, AlertCircle, CalendarPlus, Video, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

  const isClient = role === 'client';
  const isFirmUser = !isClient;

  const upcoming = hearings.slice(0, 1)[0] as Hearing | undefined;
  
  // Lawyers see the internal task checklist
  const lawyerChecklist = upcoming?.ai_checklist
    ? Object.entries(upcoming.ai_checklist as Record<string, boolean>)
    : null;

  // Clients see a friendly preparation guide
  const clientPrepTasks = upcoming ? [
    `Review the primer on what to expect during a ${upcoming.type}.`,
    "Ensure your government-issued ID is accessible.",
    "Log in or arrive 15 minutes prior to the scheduled time.",
    "Test your audio and video (if attending virtually)."
  ] : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {isFirmUser ? "Hearing Hub & Deadlines" : "Your Legal Calendar"}
          </h2>
          <p className="text-muted-foreground">
            {isFirmUser 
              ? "Upcoming court dates, depositions, and deadlines with AI-generated prep checklists."
              : "Keep track of your upcoming appointments, hearings, and required appearances."}
          </p>
        </div>
        {isFirmUser && <CreateHearingDialog cases={cases} />}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Hearings List */}
        <div className="lg:col-span-7 space-y-4">
          {hearings.length === 0 ? (
            <Card className="border-border">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <CalendarDays className="h-10 w-10 text-muted-foreground mb-4 opacity-40" />
                <p className="font-medium text-foreground">No upcoming events scheduled.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {isFirmUser 
                    ? "Create a new hearing or deadline using the button above." 
                    : "Your legal team will notify you when an appointment or hearing is scheduled."}
                </p>
              </CardContent>
            </Card>
          ) : (
            hearings.map((hearing: Hearing, i) => {
              const date = new Date(hearing.scheduled_at);
              const isNext = i === 0;
              const isVirtual = hearing.location?.toLowerCase().includes("zoom") || hearing.location?.toLowerCase().includes("virtual");

              return (
                <Card key={hearing.id} className={`border-border transition-all ${!isNext ? "opacity-75 hover:opacity-100" : ""}`}>
                  <CardContent className="p-0">
                    <div className="p-6 flex flex-col md:flex-row gap-6">
                      <div className={`shrink-0 flex flex-col items-center justify-center rounded-xl h-24 w-24 shadow-sm border border-border ${isNext ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                        <span className={`text-xs font-bold tracking-widest uppercase ${isNext ? "opacity-90" : "text-muted-foreground"}`}>
                          {date.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        <span className={`text-4xl font-serif font-bold ${!isNext && "text-foreground"}`}>
                          {date.getDate()}
                        </span>
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap justify-between items-start gap-2">
                          <h3 className="font-serif text-xl font-bold">{hearing.title}</h3>
                          <Badge variant="outline" className={`text-[10px] capitalize ${TYPE_STYLES[hearing.type] ?? TYPE_STYLES.other}`}>
                            {hearing.type}
                          </Badge>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 shrink-0" />
                            {date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                          </div>
                          {hearing.location && (
                            <div className="flex items-center gap-2 font-medium">
                              {isVirtual ? <Video className="h-4 w-4 shrink-0 text-blue-500" /> : <MapPin className="h-4 w-4 shrink-0 text-rose-500" />}
                              {hearing.location}
                            </div>
                          )}
                        </div>

                        {hearing.notes && (
                          <div className="p-3 bg-secondary/30 rounded-lg text-sm text-foreground my-2 border border-border/50">
                            {hearing.notes}
                          </div>
                        )}

                        {/* Client Actions */}
                        {isClient && isNext && (
                          <div className="pt-2 flex flex-wrap gap-2">
                            <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5" asChild>
                              <a href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(hearing.title)}`} target="_blank" rel="noreferrer">
                                <CalendarPlus className="w-3.5 h-3.5" /> Add to Calendar
                              </a>
                            </Button>
                            {isVirtual && (
                              <Button size="sm" className="h-8 text-xs gap-1.5 bg-blue-600 hover:bg-blue-700 text-white" asChild>
                                <a href="https://zoom.us/test" target="_blank" rel="noreferrer">
                                  <Video className="w-3.5 h-3.5" /> Join Meeting
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Dynamic Context Panel (Right Column) */}
        <div className="lg:col-span-5">
          {/* LAWYER VIEW: AI Prep Checklist */}
          {isFirmUser && (
            <Card className="border-primary/20 bg-primary/5 sticky top-6 shadow-sm">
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
                {lawyerChecklist && lawyerChecklist.length > 0 ? (
                  <div className="space-y-3">
                    {lawyerChecklist.map(([task, done]) => (
                      <label key={task} className="flex items-start gap-3 p-3 bg-background rounded-lg border border-border/50 shadow-sm cursor-pointer hover:border-primary transition-colors">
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
                      <label key={task} className="flex items-start gap-3 p-3 bg-background rounded-lg border border-border/50 shadow-sm cursor-pointer hover:border-primary transition-colors">
                        <input type="checkbox" className="mt-1 h-4 w-4 rounded" readOnly />
                        <span className="text-sm font-medium leading-relaxed">{task}</span>
                      </label>
                    ))}
                  </div>
                )}
                <AiDisclaimer variant="minimal" className="mt-4" />
              </CardContent>
            </Card>
          )}

          {/* CLIENT VIEW: Preparation Guide */}
          {isClient && upcoming && (
            <Card className="border-border sticky top-6 overflow-hidden shadow-sm">
              <CardHeader className="bg-secondary/10">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="h-5 w-5 text-primary" /> Client Preparation Guide
                </CardTitle>
                <CardDescription>
                  Important steps for your upcoming {upcoming.type}.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {clientPrepTasks.map((task, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        {index + 1}
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed">{task}</p>
                    </div>
                  ))}
                  
                  <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg text-sm text-amber-700 dark:text-amber-400">
                    <p className="font-semibold mb-1">Need to reschedule?</p>
                    <p>Please contact your legal team at least 48 hours in advance via secure message to request a change.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {isClient && !upcoming && (
            <Card className="border-border sticky top-6 bg-secondary/10">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  You have no mandatory appearances at this time. Relax, we are handling everything.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
