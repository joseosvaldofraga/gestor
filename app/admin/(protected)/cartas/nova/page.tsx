import { createAdminClient } from "@/lib/supabase/admin";
import { criarCarta } from "../actions";
import { CartaForm } from "../form";

export const metadata = { title: "Nova carta" };

export default async function NovaCartaPage(
  props: PageProps<"/admin/cartas/nova">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: gestoras }, { data: fundos }] = await Promise.all([
    supabase.from("gestora").select("id, nome").order("nome"),
    supabase.from("fundo").select("id, nome, gestora_id, gestora(nome)").order("nome"),
  ]);

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Nova carta
      </h1>
      <CartaForm
        action={criarCarta}
        gestoras={gestoras ?? []}
        fundos={fundos ?? []}
        erro={erro}
      />
    </div>
  );
}
