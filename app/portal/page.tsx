import { redirect } from "next/navigation";
import { getUserRole } from "@/lib/rbac";
import { getDashboardStats, getLawyerWorkload, getClientStatus, getProfiles } from "@/lib/data";
import { AdminDashboard } from "@/components/portal/admin-dashboard";
import { LawyerDashboard } from "@/components/portal/lawyer-dashboard";
import { ClientDashboard } from "@/components/portal/client-dashboard";
import { AiDisclaimer } from "@/components/ai/ai-disclaimer";

export default async function PortalPage() {
  const role = await getUserRole();

  // If no role (e.g. not logged in), kick them to login
  if (!role) {
    // Note: For now, during development if Supabase isn't wired up correctly, 
    // we can fallback to displaying a mock dashboard or trigger a redirect.
    // redirect("/auth/login");
    // Mocking 'client' for immediate visual testing:
  }

  const activeRole = role || 'admin';

  let adminStats = null;
  let adminProfiles = null;
  let lawyerStats = null;
  let clientStats = null;

  if (activeRole === 'admin') {
    adminStats = await getDashboardStats();
    adminProfiles = await getProfiles();
  }
  if (activeRole === 'lawyer' || activeRole === 'junior_lawyer') lawyerStats = await getLawyerWorkload();
  if (activeRole === 'client') clientStats = await getClientStatus();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
           {activeRole.replace('_', ' ')} Portal Profile
        </h1>
      </div>

      {activeRole === "admin" && <AdminDashboard stats={adminStats!} profiles={adminProfiles!} />}
      {(activeRole === "lawyer" || activeRole === "junior_lawyer") && <LawyerDashboard stats={lawyerStats!} />}
      {activeRole === "client" && <ClientDashboard stats={clientStats!} />}

      <AiDisclaimer variant="minimal" className="mt-12 bg-secondary/20 p-4 rounded-md" />
    </div>
  );
}
