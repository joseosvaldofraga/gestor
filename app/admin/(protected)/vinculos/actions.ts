"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";

function campos(formData: FormData) {
  return {
    gestor_id: String(formData.get("gestor_id") ?? ""),
    gestora_id: String(formData.get("gestora_id") ?? ""),
    cargo: String(formData.get("cargo") ?? "").trim(),
    data_inicio: String(formData.get("data_inicio") ?? ""),
    data_fim: String(formData.get("data_fim") ?? "").trim() || null,
    fonte_url: String(formData.get("fonte_url") ?? "").trim(),
  };
}

export async function criarVinculo(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("vinculo").insert(campos(formData));
  if (error) {
    redirect(`/admin/vinculos/novo?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/vinculos");
  redirect("/admin/vinculos");
}

export async function atualizarVinculo(id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("vinculo")
    .update(campos(formData))
    .eq("id", id);
  if (error) {
    redirect(`/admin/vinculos/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/vinculos");
  redirect("/admin/vinculos");
}

export async function excluirVinculo(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("vinculo").delete().eq("id", id);
  revalidatePath("/admin/vinculos");
}
