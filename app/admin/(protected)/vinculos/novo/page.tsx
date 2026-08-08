import { createAdminClient } from "@/lib/supabase/admin";
import { criarVinculo } from "../actions";
import { VinculoForm } from "../form";

export const metadata = { title: "Novo vínculo" };

export default async function NovoVinculoPage(
  props: PageProps<"/admin/vinculos/novo">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: gestores }, { data: gestoras }] = await Promise.all([
    supabase.from("gestor").select("id, nome").order("nome"),
    supabase.from("gestora").select("id, nome").order("nome"),
  ]);

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Novo vínculo
      </h1>
      <VinculoForm
        action={criarVinculo}
        gestores={gestores ?? []}
        gestoras={gestoras ?? []}
        erro={erro}
      />
    </div>
  );
}
