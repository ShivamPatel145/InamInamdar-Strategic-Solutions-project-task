import { getClientStatus, getMessages } from "@/lib/data";
import { LexChatClient } from "./lex-chat-client";
import { MatterSelector } from "./matter-selector";
import { getUserRole } from "@/lib/rbac";
import { Scale } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ caseId?: string }> }) {
  const role = await getUserRole();
  const { getCases } = await import("@/lib/data");
  const cases = await getCases();
  
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const currentUserId = user?.id || "";

  const params = await searchParams;
  let caseId = params?.caseId;

  if (!caseId) {
    if (role === "client") {
      caseId = cases[0]?.id;
    } else {
      // For Firm Staff, default to the oldest seeded case initially to match the client demo
      caseId = cases[cases.length - 1]?.id || cases[0]?.id;
    }
  }

  if (!caseId) {
     return (
       <div className="flex flex-col items-center justify-center h-[60vh] text-center opacity-70 animate-in fade-in zoom-in-95 duration-500">
         <Scale className="h-14 w-14 text-muted-foreground mb-4" />
         <h2 className="text-2xl font-bold font-serif">No Active Matters Found</h2>
         <p className="text-muted-foreground mt-2 max-w-sm">Chat threads will appear here securely once a legal matter is formally opened.</p>
       </div>
     );
  }

  const messages = await getMessages(caseId);

  return (
    <div className="flex flex-col">
      {role !== 'client' && (
        <MatterSelector cases={cases} currentCaseId={caseId} />
      )}
      
      <LexChatClient key={caseId} initialMessages={messages} caseId={caseId} currentUserId={currentUserId} currentUserRole={role} />
    </div>
  );
}
