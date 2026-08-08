import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarGestor } from "../actions";
import { GestorForm } from "../form";

export const metadata = { title: "Editar gestor" };

export default async function EditarGestorPage(
  props: PageProps<"/admin/gestores/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const { data: gestor } = await supabase
    .from("gestor")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!gestor) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar {gestor.nome}
      </h1>
      <GestorForm action={atualizarGestor.bind(null, id)} gestor={gestor} erro={erro} />
    </div>
  );
}
