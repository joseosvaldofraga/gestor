"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";
import type { Database } from "@/lib/supabase/types";

function campos(formData: FormData) {
  return {
    gestor_id: String(formData.get("gestor_id") ?? ""),
    tipo: String(formData.get("tipo") ?? "") as Database["public"]["Enums"]["link_externo_tipo"],
    titulo: String(formData.get("titulo") ?? "").trim(),
    url: String(formData.get("url") ?? "").trim(),
    data: String(formData.get("data") ?? "").trim() || null,
    fonte_url: String(formData.get("fonte_url") ?? "").trim(),
  };
}

export async function criarLink(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("link_externo").insert(campos(formData));
  if (error) {
    redirect(`/admin/links/novo?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/links");
  redirect("/admin/links");
}

export async function atualizarLink(id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("link_externo")
    .update(campos(formData))
    .eq("id", id);
  if (error) {
    redirect(`/admin/links/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/links");
  redirect("/admin/links");
}

export async function excluirLink(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("link_externo").delete().eq("id", id);
  revalidatePath("/admin/links");
}
