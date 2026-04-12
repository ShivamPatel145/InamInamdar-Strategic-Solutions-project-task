import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, Activity, FileText } from "lucide-react";
import type { Profile } from "@/lib/data";
import { promoteUserRole } from "@/lib/actions";

export function AdminDashboard({ stats, profiles }: { stats: { totalCases: number, registeredUsers: number, vaultUsageBytes: number }, profiles: Profile[] }) {
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024, sizes = ['B', 'KB', 'MB', 'GB', 'TB'], i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Firm Analytics & Operations</h2>
        <p className="text-muted-foreground">High-level systemic overview of all firm activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Active Cases</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCases}</div>
            <p className="text-xs text-muted-foreground">Total records in database</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Registered Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.registeredUsers}</div>
            <p className="text-xs text-muted-foreground">Firm & client accounts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue Generated</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">$4.1M</div>
            <p className="text-xs text-muted-foreground">+8.4% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vault Usage</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatBytes(stats.vaultUsageBytes)}</div>
            <p className="text-xs text-muted-foreground">Across all buckets</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-1 border-primary/20">
          <CardHeader>
            <CardTitle>Firm Staff Director</CardTitle>
          </CardHeader>
          <CardContent className="h-64 overflow-y-auto">
            <div className="space-y-4">
              {profiles.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-secondary/10 border border-border/50 rounded-lg">
                  <div>
                    <p className="text-sm font-bold">{p.first_name || 'Unregistered'} {p.last_name || 'User'}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{p.id.split('-')[0]}</p>
                  </div>
                  <form action={async (formData) => {
                    "use server";
                    const newRole = formData.get("role") as any;
                    await promoteUserRole(p.id, newRole);
                  }}>
                    <div className="flex items-center gap-2">
                       <select name="role" defaultValue={p.role} className="text-xs bg-background border border-border rounded px-2 py-1">
                         <option value="client">Client</option>
                         <option value="junior_lawyer">Jr. Lawyer</option>
                         <option value="lawyer">Lawyer</option>
                         <option value="admin">Admin</option>
                       </select>
                       <button type="submit" className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Save</button>
                    </div>
                  </form>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Global Access Logs</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground leading-relaxed">System security audit logs loaded. Showing last 5 connections to sensitive vault paths.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
