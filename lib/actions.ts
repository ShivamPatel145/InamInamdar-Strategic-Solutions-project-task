"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { calculateInvoiceTotal, sanitizeMoney } from "@/lib/invoice";

export async function createCase(formData: FormData) {
  const supabase = await createClient();
  
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const practice_area = formData.get("practice_area") as string;
  const priority = (formData.get("priority") as "low" | "medium" | "high" | "urgent") || "medium";
  
  if (!title) {
    throw new Error("Title is required");
  }

  // Generate a random case number logic (e.g. LEX-2026-XXXX)
  const caseIdPart = Math.floor(1000 + Math.random() * 9000);
  const case_number = `LEX-${new Date().getFullYear()}-${caseIdPart}`;

  const { data, error } = await supabase.from("cases").insert({
    title,
    description,
    practice_area,
    priority,
    status: "intake",
    case_number,
    opened_at: new Date().toISOString()
  }).select().single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/portal/cases");
  return data;
}

export async function updateCaseStatus(caseId: string, status: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from("cases")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", caseId)
    .select().single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/portal/cases");
  return data;
}

export async function saveDocumentMetadata(metadata: {
  name: string;
  storage_path: string;
  file_size: number;
  mime_type: string;
}) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from("documents")
    .insert({
      ...metadata,
      version: 1,
      is_private: false
    })
    .select().single();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/portal/documents");
  return data;
}

export async function submitIntake(formData: FormData) {
  const supabase = await createClient();
  const title = "New Intake: " + formData.get("fullName");
  const description = formData.get("context") as string;
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) throw new Error("Not authenticated");
  
  const case_number = `LXO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const { error } = await supabase.from("cases").insert({
    title,
    description,
    case_number,
    status: "intake",
    client_id: user.id
  });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/intake");
}

export async function sendMessageAction(caseId: string, content: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) throw new Error("Not authenticated");
  
  const { error } = await supabase.from("messages").insert({
    case_id: caseId,
    content,
    sender_id: user.id,
    is_ai: false
  });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/messages");
}

export async function deleteMessageAction(messageId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) throw new Error("Not authenticated");
  
  const { error } = await supabase.from("messages").delete().eq("id", messageId).eq("sender_id", user.id);
  if (error) throw new Error(error.message);
  revalidatePath("/portal/messages");
}

export async function promoteUserRole(userId: string, targetRole: 'admin' | 'lawyer' | 'junior_lawyer' | 'client') {
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ role: targetRole }).eq("id", userId);
  if (error) throw new Error(error.message);
  revalidatePath("/portal");
}

export async function createHearing(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) throw new Error("Not authenticated");

  const case_id = formData.get("case_id") as string;
  const title = formData.get("title") as string;
  const type = formData.get("type") as string;
  const scheduled_at = formData.get("scheduled_at") as string;
  const location = formData.get("location") as string;
  const notes = formData.get("notes") as string;

  const { error } = await supabase.from("hearings").insert({
    case_id,
    title,
    type,
    scheduled_at,
    location,
    notes,
    created_by: user.id
  });

  if (error) throw new Error(error.message);
  revalidatePath("/portal/calendar");
}

export async function createInvoice(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) throw new Error("Not authenticated");

  const case_id = formData.get("case_id") as string;
  const subtotal = parseFloat(formData.get("subtotal") as string);
  const tax_amount = parseFloat(formData.get("tax_amount") as string);
  const due_date = formData.get("due_date") as string;
  const notes = formData.get("notes") as string;

  // Fetch case to get client
  const { data: caseInfo } = await supabase.from("cases").select("client_id, case_number, title").eq("id", case_id).single();
  
  let client_name = "Unknown Client";
  let client_id = null;
  if(caseInfo?.client_id) {
    client_id = caseInfo.client_id;
    const { data: profile } = await supabase.from("profiles").select("first_name, last_name").eq("id", client_id).single();
    if(profile) client_name = `${profile.first_name || ''} ${profile.last_name || ''}`.trim();
  }

  const invoice_number = `INV-${new Date().getFullYear()}${new Date().getMonth()+1}-${Math.floor(100+Math.random()*900)}`;

  const { data, error } = await supabase.from("invoices").insert({
    invoice_number,
    case_id,
    client_id,
    client_name: client_name || "Client",
    client_email: `${client_name.replace(" ", "").toLowerCase()}@example.com`,
    matter_reference: caseInfo?.case_number ? `${caseInfo.case_number} - ${caseInfo.title}` : null,
    status: 'draft',
    subtotal,
    tax_amount,
    total_amount: subtotal + tax_amount,
    due_date: due_date || null,
    notes: notes,
    created_by: user.id
  }).select('id').single();

  if (error) throw new Error(error.message);
  revalidatePath("/portal/billing");
  return data.id;
}

type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

export async function updateInvoiceAction(input: {
  id: string
  status: InvoiceStatus
  due_date: string | null
  notes: string | null
  subtotal: number
  tax_amount: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error('Not authenticated')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || (profile.role !== 'admin' && profile.role !== 'lawyer')) {
    throw new Error('Unauthorized')
  }

  const subtotal = Number.isFinite(input.subtotal) ? input.subtotal : 0
  const tax_amount = Number.isFinite(input.tax_amount) ? input.tax_amount : 0
  const total_amount = calculateInvoiceTotal(subtotal, tax_amount)

  const { error } = await supabase
    .from('invoices')
    .update({
      status: input.status,
      due_date: input.due_date || null,
      notes: input.notes || null,
      subtotal: sanitizeMoney(subtotal),
      tax_amount: sanitizeMoney(tax_amount),
      total_amount,
      updated_at: new Date().toISOString(),
    })
    .eq('id', input.id)

  if (error) throw new Error(error.message)

  revalidatePath('/portal/billing')
}

export async function deleteInvoiceAction(invoiceId: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error('Not authenticated')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (!profile || (profile.role !== 'admin' && profile.role !== 'lawyer')) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase
    .from('invoices')
    .delete()
    .eq('id', invoiceId)

  if (error) throw new Error(error.message)

  revalidatePath('/portal/billing')
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;
  const phone = formData.get("phone") as string;

  const { error } = await supabase
    .from("profiles")
    .update({ first_name, last_name, phone, updated_at: new Date().toISOString() })
    .eq("id", user.id);

  if (error) throw new Error(error.message);
  revalidatePath("/portal/settings");
}
