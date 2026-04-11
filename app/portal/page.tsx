import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Scale,
  FileText,
  Calendar,
  MessageSquare,
  Clock,
  User,
  LogOut,
  Bell,
  ChevronRight,
  Briefcase,
  Shield,
} from "lucide-react"

async function signOut() {
  "use server"
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/")
}

export default async function PortalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const firstName = user.user_metadata?.first_name || "Client"
  const lastName = user.user_metadata?.last_name || ""

  // Mock case data - in production, this would come from the database
  const activeCases = [
    {
      id: "CASE-2024-001",
      title: "Employment Discrimination Claim",
      status: "In Progress",
      attorney: "Sarah Mitchell",
      lastUpdate: "2 days ago",
    },
    {
      id: "CASE-2024-002",
      title: "Contract Review",
      status: "Pending Review",
      attorney: "Michael Chen",
      lastUpdate: "5 days ago",
    },
  ]

  const upcomingAppointments = [
    {
      date: "Apr 15, 2026",
      time: "10:00 AM",
      type: "Case Review Meeting",
      attorney: "Sarah Mitchell",
    },
    {
      date: "Apr 22, 2026",
      time: "2:30 PM",
      type: "Deposition Preparation",
      attorney: "Sarah Mitchell",
    },
  ]

  const recentDocuments = [
    { name: "Employment Contract.pdf", date: "Apr 8, 2026" },
    { name: "Evidence Summary.docx", date: "Apr 5, 2026" },
    { name: "Witness Statement.pdf", date: "Apr 1, 2026" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">LexOS++</span>
            </Link>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-foreground">{firstName} {lastName}</p>
                  <p className="text-xs text-muted-foreground">Client Portal</p>
                </div>
              </div>
              <form action={signOut}>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-foreground">
            Welcome back, {firstName}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s an overview of your legal matters and upcoming appointments.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="text-sm">Message Attorney</span>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-sm">Schedule Meeting</span>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-sm">Upload Document</span>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            <span className="text-sm">View All Cases</span>
          </Button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active Cases */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-serif">Active Cases</CardTitle>
                  <CardDescription>Your current legal matters</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeCases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-foreground">{caseItem.title}</p>
                        <p className="text-sm text-muted-foreground">{caseItem.id}</p>
                      </div>
                      <Badge
                        variant={caseItem.status === "In Progress" ? "default" : "secondary"}
                        className={caseItem.status === "In Progress" ? "bg-primary" : ""}
                      >
                        {caseItem.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {caseItem.attorney}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Updated {caseItem.lastUpdate}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-serif">Upcoming Appointments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.map((apt, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex flex-col items-center justify-center text-primary shrink-0">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{apt.type}</p>
                      <p className="text-xs text-muted-foreground">{apt.date} at {apt.time}</p>
                      <p className="text-xs text-muted-foreground">with {apt.attorney}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Documents */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-serif">Recent Documents</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentDocuments.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Secure Portal</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      All communications are protected by attorney-client privilege and encrypted.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
