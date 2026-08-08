import { criarGestor } from "../actions";
import { GestorForm } from "../form";

export const metadata = { title: "Novo gestor" };

export default async function NovoGestorPage(
  props: PageProps<"/admin/gestores/novo">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Novo gestor
      </h1>
      <GestorForm action={criarGestor} erro={erro} />
    </div>
  );
}
