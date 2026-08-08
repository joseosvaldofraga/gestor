import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { atualizarGestora } from "../actions";
import { GestoraForm } from "../form";

export const metadata = { title: "Editar gestora" };

export default async function EditarGestoraPage(
  props: PageProps<"/admin/gestoras/[id]">,
) {
  const { id } = await props.params;
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  const supabase = createAdminClient();
  const { data: gestora } = await supabase
    .from("gestora")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!gestora) notFound();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Editar {gestora.nome}
      </h1>
      <GestoraForm action={atualizarGestora.bind(null, id)} gestora={gestora} erro={erro} />
    </div>
  );
}
