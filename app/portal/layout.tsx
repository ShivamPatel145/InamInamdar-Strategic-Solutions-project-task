import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserRole, getProfile } from "@/lib/rbac";
import { ResearchCopilot } from "@/components/ai/research-copilot";
import { PortalSidebar } from "@/components/portal/portal-sidebar";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [role, profile] = await Promise.all([getUserRole(), getProfile()]);
  const activeRole = role || "admin";
  const isFirmUser = activeRole === "admin" || activeRole === "lawyer" || activeRole === "junior_lawyer";
  const isAdmin = activeRole === "admin";

  if (!role) {
    redirect("/auth/login");
  }

  const firstName = profile?.first_name || profile?.full_name?.split(" ")[0] || "User";
  const userInitial = firstName.charAt(0).toUpperCase();
  const displayName = profile?.full_name || `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim() || "Portal User";

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Sidebar */}
      <PortalSidebar
        isFirmUser={isFirmUser}
        isAdmin={isAdmin}
        userInitial={userInitial}
        userName={displayName}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        <div className="p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {isFirmUser && <ResearchCopilot />}
    </div>
  );
}
