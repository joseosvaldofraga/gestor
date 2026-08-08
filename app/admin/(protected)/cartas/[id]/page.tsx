import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarCarta } from "../actions";
import { CartaForm } from "../form";

export const metadata = { title: "Editar carta" };

export default async function EditarCartaPage(
  props: PageProps<"/admin/cartas/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: carta }, { data: gestoras }, { data: fundos }] =
    await Promise.all([
      supabase.from("carta").select("*").eq("id", id).maybeSingle(),
      supabase.from("gestora").select("id, nome").order("nome"),
      supabase.from("fundo").select("id, nome, gestora_id, gestora(nome)").order("nome"),
    ]);

  if (!carta) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar carta
      </h1>
      <CartaForm
        action={atualizarCarta.bind(null, id, carta.verificada_em)}
        carta={carta}
        gestoras={gestoras ?? []}
        fundos={fundos ?? []}
        erro={erro}
      />
    </div>
  );
}
