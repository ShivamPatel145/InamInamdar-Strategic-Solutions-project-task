import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getProfile } from "@/lib/rbac";
import { updateProfile } from "@/lib/actions";
import { Badge } from "@/components/ui/badge";

export default async function SettingsModule() {
  const profile = await getProfile();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
          <p className="text-muted-foreground">Manage your account preferences, security, and notifications.</p>
        </div>
        {profile?.role && (
          <Badge variant="outline" className="capitalize text-sm px-3 py-1 border-primary/30 text-primary">
            {profile.role.replace("_", " ")}
          </Badge>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Profile Info — Live from DB */}
        <Card className="lg:col-span-8 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" /> Profile Information
            </CardTitle>
            <CardDescription>Your details are loaded from your account record. Changes are saved securely.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={updateProfile} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">First Name</label>
                  <Input name="first_name" defaultValue={profile?.first_name ?? ""} placeholder="First name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Last Name</label>
                  <Input name="last_name" defaultValue={profile?.last_name ?? ""} placeholder="Last name" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Phone Number</label>
                <Input name="phone" defaultValue={profile?.phone ?? ""} placeholder="+1 (555) 000-0000" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Account ID</label>
                <Input defaultValue={profile?.id ?? "—"} disabled className="font-mono text-xs" />
                <p className="text-xs text-muted-foreground">Your unique profile identifier — used by your firm's administrators.</p>
              </div>
              <Button type="submit">Save Changes</Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-border">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Shield className="h-5 w-5" /> Security
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Two-Factor Auth</p>
                  <p className="text-xs text-muted-foreground">Require 2FA on every login</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Change Password</p>
                  <p className="text-xs text-muted-foreground">Via Supabase Auth email flow</p>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Active Sessions</p>
                  <p className="text-xs text-muted-foreground">Manage logged-in devices</p>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Bell className="h-5 w-5" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                <div>
                  <p className="text-sm font-bold leading-none mb-1">Email Alerts</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">Receive emails when documents are uploaded to your vault.</p>
                </div>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                <div>
                  <p className="text-sm font-bold leading-none mb-1">Hearing Reminders</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">24hr notices prior to scheduled hearings.</p>
                </div>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <div>
                  <p className="text-sm font-bold leading-none mb-1">New Message Alerts</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">Notify when your attorney replies via LexChat.</p>
                </div>
              </label>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
