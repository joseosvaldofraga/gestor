import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarVinculo } from "../actions";
import { VinculoForm } from "../form";

export const metadata = { title: "Editar vínculo" };

export default async function EditarVinculoPage(
  props: PageProps<"/admin/vinculos/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: vinculo }, { data: gestores }, { data: gestoras }] =
    await Promise.all([
      supabase.from("vinculo").select("*").eq("id", id).maybeSingle(),
      supabase.from("gestor").select("id, nome").order("nome"),
      supabase.from("gestora").select("id, nome").order("nome"),
    ]);

  if (!vinculo) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar vínculo
      </h1>
      <VinculoForm
        action={atualizarVinculo.bind(null, id)}
        vinculo={vinculo}
        gestores={gestores ?? []}
        gestoras={gestoras ?? []}
        erro={erro}
      />
    </div>
  );
}
