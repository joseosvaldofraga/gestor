import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function allowlist(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

// Chamar no topo de toda página/Server Action de /admin. Não confiar só
// no proxy.ts: cada Server Action é um endpoint próprio e precisa
// revalidar por conta própria.
export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email || !allowlist().includes(user.email.toLowerCase())) {
    redirect("/admin/login");
  }

  return user;
}
