import { createClient } from "@/lib/supabase/server";

export type Role = "admin" | "lawyer" | "junior_lawyer" | "client";

export async function getUserRole(): Promise<Role | null> {
  const supabase = createClient();
  
  const { data: { user }, error: userError } = await (await supabase).auth.getUser();
  if (userError || !user) return null;

  const { data, error } = await (await supabase)
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error || !data) return null;

  return data.role as Role;
}

export async function requireRole(allowedRoles: Role[]) {
  const role = await getUserRole();
  
  if (!role || !allowedRoles.includes(role)) {
    throw new Error("Unauthorized access");
  }
  
  return role;
}

export async function isAdmin() {
  const role = await getUserRole();
  return role === "admin";
}

export async function isLawyer() {
  const role = await getUserRole();
  return role === "lawyer" || role === "admin";
}

export async function getProfile() {
  const supabase = createClient();
  const { data: { user } } = await (await supabase).auth.getUser();
  
  if (!user) return null;

  const { data } = await (await supabase)
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data;
}
