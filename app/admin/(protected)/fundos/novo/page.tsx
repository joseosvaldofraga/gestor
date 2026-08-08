import { createAdminClient } from "@/lib/supabase/admin";
import { criarFundo } from "../actions";
import { FundoForm } from "../form";

export const metadata = { title: "Novo fundo" };

export default async function NovoFundoPage(
  props: PageProps<"/admin/fundos/novo">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const { data: gestoras } = await supabase
    .from("gestora")
    .select("id, nome")
    .order("nome");

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Novo fundo
      </h1>
      <FundoForm action={criarFundo} gestoras={gestoras ?? []} erro={erro} />
    </div>
  );
}
