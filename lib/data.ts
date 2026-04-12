import { createClient } from "@/lib/supabase/server";

export type CaseStatus = 'intake' | 'discovery' | 'litigation' | 'settlement' | 'closed' | 'archived';
export type CasePriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Case {
  id: string;
  case_number: string;
  title: string;
  description: string | null;
  status: CaseStatus;
  priority: CasePriority;
  practice_area: string | null;
  client_id: string | null;
  assigned_to: string | null;
  opened_at: string | null;
  expected_close: string | null;
  created_at: string;
  updated_at: string;
}

export interface CaseNote {
  id: string;
  case_id: string;
  author_id: string | null;
  content: string;
  is_private: boolean;
  created_at: string;
}

export interface Document {
  id: string;
  case_id: string | null;
  uploaded_by: string | null;
  name: string;
  storage_path: string;
  file_size: number | null;
  mime_type: string | null;
  version: number;
  is_private: boolean;
  created_at: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  case_id: string | null;
  client_id: string | null;
  client_name: string;
  client_email: string;
  matter_reference: string | null;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  subtotal: number;
  tax_amount: number;
  total_amount: number;
  trust_applied: number;
  due_date: string | null;
  notes: string | null;
  created_at: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  source: string | null;
  practice_area: string | null;
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'engaged' | 'lost';
  lead_score: number | null;
  ai_summary: string | null;
  assigned_to: string | null;
  created_at: string;
}

export interface Hearing {
  id: string;
  case_id: string;
  title: string;
  type: string;
  scheduled_at: string;
  location: string | null;
  notes: string | null;
  ai_checklist: Record<string, boolean> | null;
  reminder_sent: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  case_id: string;
  sender_id: string | null;
  content: string;
  is_ai: boolean;
  created_at: string;
  profiles?: { role: string, first_name: string, last_name: string };
}

export interface Profile {
  id: string;
  role: string;
  first_name: string;
  last_name: string;
  created_at: string;
}

// ─── Data Fetchers (Server-Side) ───────────────────────────────────────────

export async function getCases(): Promise<Case[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("cases")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("getCases error:", error.message); return []; }
  return data ?? [];
}

export async function getCaseNotes(caseId: string): Promise<CaseNote[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("case_notes")
    .select("*")
    .eq("case_id", caseId)
    .eq("is_private", false)
    .order("created_at", { ascending: false });
  if (error) { console.error("getCaseNotes error:", error.message); return []; }
  return data ?? [];
}

export async function getDocuments(): Promise<Document[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("documents")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("getDocuments error:", error.message); return []; }
  return data ?? [];
}

export async function getInvoices(): Promise<Invoice[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("invoices")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error("getInvoices error:", error.message); return []; }
  return data ?? [];
}

export async function getLeads(): Promise<Lead[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("lead_score", { ascending: false });
  if (error) { console.error("getLeads error:", error.message); return []; }
  return data ?? [];
}

export async function getHearings(): Promise<Hearing[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("hearings")
    .select("*")
    .gte("scheduled_at", new Date().toISOString())
    .order("scheduled_at", { ascending: true });
  if (error) { console.error("getHearings error:", error.message); return []; }
  return data ?? [];
}

export async function getDashboardStats() {
  const cases = await getCases();
  const docs = await getDocuments();
  const supabase = await createClient();
  const { count: usersCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
  
  return {
    totalCases: cases.length,
    registeredUsers: usersCount || 0,
    vaultUsageBytes: docs.reduce((acc, d) => acc + (d.file_size || 0), 0)
  };
}

export async function getLawyerWorkload() {
  const cases = await getCases();
  const hearings = await getHearings();
  const leads = await getLeads();
  const supabase = await createClient();
  const { count: unreadCount } = await supabase
    .from("messages")
    .select("*", { count: "exact", head: true })
    .is("read_at", null);
  return {
    cases,
    hearingsCount: hearings.length,
    leadsCount: leads.filter(l => l.status === 'new').length,
    unreadMessages: unreadCount ?? 0
  };
}

export async function getClientStatus() {
  const cases = await getCases();
  const docs = await getDocuments();
  const invoices = await getInvoices();
  return {
    activeCase: cases[0] || null,
    documents: docs.slice(0, 5),
    invoices: invoices.slice(0, 3)
  };
}

export async function getMessages(caseId: string): Promise<Message[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*, profiles(role, first_name, last_name)")
    .eq("case_id", caseId)
    .order("created_at", { ascending: true });
  if (error) return [];
  return data ?? [];
}

export async function getProfiles(): Promise<Profile[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data ?? [];
}
