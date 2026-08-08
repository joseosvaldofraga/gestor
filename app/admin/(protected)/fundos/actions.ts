"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";

function campos(formData: FormData) {
  return {
    gestora_id: String(formData.get("gestora_id") ?? ""),
    nome: String(formData.get("nome") ?? "").trim(),
    tipo: String(formData.get("tipo") ?? "").trim() || null,
    publico_alvo: String(formData.get("publico_alvo") ?? "").trim() || null,
    fonte_url: String(formData.get("fonte_url") ?? "").trim(),
    ativo: formData.get("ativo") === "on",
  };
}

export async function criarFundo(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("fundo").insert(campos(formData));
  if (error) {
    redirect(`/admin/fundos/novo?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/fundos");
  redirect("/admin/fundos");
}

export async function atualizarFundo(id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("fundo")
    .update(campos(formData))
    .eq("id", id);
  if (error) {
    redirect(`/admin/fundos/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/fundos");
  redirect("/admin/fundos");
}

export async function excluirFundo(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("fundo").delete().eq("id", id);
  revalidatePath("/admin/fundos");
}
