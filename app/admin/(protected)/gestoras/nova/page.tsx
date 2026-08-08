import { criarGestora } from "../actions";
import { GestoraForm } from "../form";

export const metadata = { title: "Nova gestora" };

export default async function NovaGestoraPage(
  props: PageProps<"/admin/gestoras/nova">,
) {
  const sp = await props.searchParams;
  const erro = typeof sp.erro === "string" ? sp.erro : undefined;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Nova gestora
      </h1>
      <GestoraForm action={criarGestora} erro={erro} />
    </div>
  );
}
