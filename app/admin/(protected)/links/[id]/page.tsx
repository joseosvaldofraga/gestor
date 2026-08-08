import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarLink } from "../actions";
import { LinkForm } from "../form";

export const metadata = { title: "Editar link" };

export default async function EditarLinkPage(
  props: PageProps<"/admin/links/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const [{ data: link }, { data: gestores }] = await Promise.all([
    supabase.from("link_externo").select("*").eq("id", id).maybeSingle(),
    supabase.from("gestor").select("id, nome").order("nome"),
  ]);

  if (!link) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar link
      </h1>
      <LinkForm
        action={atualizarLink.bind(null, id)}
        link={link}
        gestores={gestores ?? []}
        erro={erro}
      />
    </div>
  );
}
