import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { ROTULO_LINK_TIPO } from "@/lib/format";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirLink } from "./actions";

export const metadata = { title: "Links externos" };

export default async function LinksPage() {
  const supabase = createAdminClient();
  const { data: links } = await supabase
    .from("link_externo")
    .select("*, gestor(nome)")
    .order("data", { ascending: false, nullsFirst: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Links externos
        </h1>
        <Link
          href="/admin/links/novo"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + novo
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Título</th>
            <th className="py-2">Gestor</th>
            <th className="py-2">Tipo</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(links ?? []).map((l) => (
            <tr key={l.id} className="border-b border-line">
              <td className="py-2">{l.titulo}</td>
              <td className="py-2">{l.gestor?.nome}</td>
              <td className="py-2 font-mono text-xs text-ink-soft">{ROTULO_LINK_TIPO[l.tipo]}</td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/links/${l.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirLink.bind(null, l.id)}>
                    <BotaoExcluir />
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
