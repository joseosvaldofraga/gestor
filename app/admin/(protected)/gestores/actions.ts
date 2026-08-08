"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";

function campos(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    nome: String(formData.get("nome") ?? "").trim(),
    x_handle: String(formData.get("x_handle") ?? "").trim() || null,
    linkedin_url: String(formData.get("linkedin_url") ?? "").trim() || null,
    substack_url: String(formData.get("substack_url") ?? "").trim() || null,
    fonte_url: String(formData.get("fonte_url") ?? "").trim(),
    ativo: formData.get("ativo") === "on",
  };
}

export async function criarGestor(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("gestor").insert(campos(formData));
  if (error) {
    redirect(`/admin/gestores/novo?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/gestores");
  redirect("/admin/gestores");
}

export async function atualizarGestor(id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("gestor")
    .update(campos(formData))
    .eq("id", id);
  if (error) {
    redirect(`/admin/gestores/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/gestores");
  redirect("/admin/gestores");
}

export async function excluirGestor(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("gestor").delete().eq("id", id);
  revalidatePath("/admin/gestores");
}
