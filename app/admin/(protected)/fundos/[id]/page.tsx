import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarFundo } from "../actions";
import { FundoForm } from "../form";

export const metadata = { title: "Editar fundo" };

export default async function EditarFundoPage(
  props: PageProps<"/admin/fundos/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: fundo }, { data: gestoras }] = await Promise.all([
    supabase.from("fundo").select("*").eq("id", id).maybeSingle(),
    supabase.from("gestora").select("id, nome").order("nome"),
  ]);

  if (!fundo) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar {fundo.nome}
      </h1>
      <FundoForm
        action={atualizarFundo.bind(null, id)}
        fundo={fundo}
        gestoras={gestoras ?? []}
        erro={erro}
      />
    </div>
  );
}
