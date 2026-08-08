import { createAdminClient } from "@/lib/supabase/admin";
import { criarLink } from "../actions";
import { LinkForm } from "../form";

export const metadata = { title: "Novo link" };

export default async function NovoLinkPage(
  props: PageProps<"/admin/links/novo">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const { data: gestores } = await supabase
    .from("gestor")
    .select("id, nome")
    .order("nome");

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Novo link externo
      </h1>
      <LinkForm action={criarLink} gestores={gestores ?? []} erro={erro} />
    </div>
  );
}
