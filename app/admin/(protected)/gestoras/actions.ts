"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";

function campos(formData: FormData) {
  return {
    slug: String(formData.get("slug") ?? "").trim(),
    nome: String(formData.get("nome") ?? "").trim(),
    pais: String(formData.get("pais") ?? "").trim() || "Brasil",
    cnpj: String(formData.get("cnpj") ?? "").trim() || null,
    site_url: String(formData.get("site_url") ?? "").trim() || null,
    cartas_url: String(formData.get("cartas_url") ?? "").trim() || null,
    descricao: String(formData.get("descricao") ?? "").trim() || null,
    fonte_url: String(formData.get("fonte_url") ?? "").trim(),
    ativo: formData.get("ativo") === "on",
  };
}

export async function criarGestora(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("gestora").insert(campos(formData));
  if (error) {
    redirect(`/admin/gestoras/nova?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/gestoras");
  redirect("/admin/gestoras");
}

export async function atualizarGestora(id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("gestora")
    .update(campos(formData))
    .eq("id", id);
  if (error) {
    redirect(`/admin/gestoras/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/gestoras");
  redirect("/admin/gestoras");
}

export async function excluirGestora(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("gestora").delete().eq("id", id);
  revalidatePath("/admin/gestoras");
}
