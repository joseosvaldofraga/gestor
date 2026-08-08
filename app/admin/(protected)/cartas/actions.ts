"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin";
import type { Database } from "@/lib/supabase/types";

function campos(formData: FormData, verificadaAnterior: string | null) {
  return {
    gestora_id: String(formData.get("gestora_id") ?? ""),
    fundo_id: String(formData.get("fundo_id") ?? "") || null,
    titulo: String(formData.get("titulo") ?? "").trim(),
    data_referencia: String(formData.get("data_referencia") ?? ""),
    url_original: String(formData.get("url_original") ?? "").trim(),
    tipo: String(formData.get("tipo") ?? "") as Database["public"]["Enums"]["carta_tipo"],
    // Default true de propósito (CLAUDE.md): em dúvida, restrita.
    restrita: formData.get("restrita") === "on",
    verificada_em:
      formData.get("verificar_agora") === "on"
        ? new Date().toISOString()
        : verificadaAnterior,
  };
}

export async function criarCarta(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("carta").insert(campos(formData, null));
  if (error) {
    redirect(`/admin/cartas/nova?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/cartas");
  redirect("/admin/cartas");
}

export async function atualizarCarta(
  id: string,
  verificadaAnterior: string | null,
  formData: FormData,
) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("carta")
    .update(campos(formData, verificadaAnterior))
    .eq("id", id);
  if (error) {
    redirect(`/admin/cartas/${id}?erro=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/admin/cartas");
  redirect("/admin/cartas");
}

export async function excluirCarta(id: string) {
  await requireAdmin();
  const supabase = createAdminClient();
  await supabase.from("carta").delete().eq("id", id);
  revalidatePath("/admin/cartas");
}
