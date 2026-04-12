import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gavel, Users, Bell, Search, LayoutList } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Case } from "@/lib/data";

export function LawyerDashboard({ stats }: { stats: { cases: Case[], hearingsCount: number, leadsCount: number, unreadMessages: number } }) {
  const casesByStatus = (status: string) => stats.cases.filter(c => c.status === status.toLowerCase());

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Active Workload</h2>
          <p className="text-muted-foreground">Manage your assigned cases and client communications.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="CMD+K Global Search..." className="pl-9 bg-secondary/50" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Hearings</CardTitle>
            <Gavel className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.hearingsCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Upcoming hearings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Client Inquiries</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.leadsCount}</div>
            <p className="text-xs text-muted-foreground mt-1">From QualifyAI intake bot</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{stats.unreadMessages}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting response</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><LayoutList className="h-5 w-5" /> Case Flow Kanban</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {['Intake', 'Discovery', 'Litigation', 'Closed'].map((stage) => (
             <div key={stage} className="bg-secondary/20 p-4 rounded-xl border border-border min-h-[300px]">
                <h4 className="font-semibold text-sm uppercase tracking-widest text-muted-foreground mb-4">{stage}</h4>
                {casesByStatus(stage).length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">No cases.</p>
                ) : (
                  casesByStatus(stage).map(c => (
                    <Card key={c.id} className="p-3 border-border/80 shadow-sm mb-3">
                      <p className="text-xs font-bold font-mono">{c.case_number}</p>
                      <p className="text-sm font-medium mt-1">{c.title}</p>
                      <div className={`mt-2 text-[10px] uppercase font-bold text-white rounded px-2 py-0.5 inline-block ${c.priority === 'high' || c.priority === 'urgent' ? 'bg-rose-500' : 'bg-blue-500'}`}>
                        {c.priority} Priority
                      </div>
                    </Card>
                  ))
                )}
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
