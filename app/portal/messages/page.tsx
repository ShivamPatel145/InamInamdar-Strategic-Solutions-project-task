import { getClientStatus, getMessages, getDashboardStats } from "@/lib/data";
import { LexChatClient } from "./lex-chat-client";
import { getUserRole } from "@/lib/rbac";

export default async function MessagesPage() {
  const role = await getUserRole();
  let caseId = null;

  if (role === "client") {
    const { activeCase } = await getClientStatus();
    caseId = activeCase?.id;
  } else {
    // If Admin/Lawyer, just grab the most recent global case for demo purposes
    const { totalCases } = await getDashboardStats(); 
    // Wait, getDashboardStats doesn't return case IDs. We can just use getCases
    const { getCases } = await import("@/lib/data");
    const cases = await getCases();
    caseId = cases[0]?.id;
  }

  if (!caseId) {
     return (
       <div className="flex items-center justify-center h-64 text-center">
         <h2 className="text-xl font-bold">No active cases found.</h2>
       </div>
     );
  }

  const messages = await getMessages(caseId);
  return <LexChatClient initialMessages={messages} caseId={caseId} />;
}
