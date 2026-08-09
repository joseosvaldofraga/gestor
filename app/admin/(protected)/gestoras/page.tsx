import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirGestora } from "./actions";

export const metadata = { title: "Gestoras" };

export default async function GestorasPage() {
  const supabase = createAdminClient();
  const { data: gestoras } = await supabase
    .from("gestora")
    .select("*")
    .order("nome");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Gestoras
        </h1>
        <Link
          href="/admin/gestoras/nova"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + nova
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Nome</th>
            <th className="py-2">Slug</th>
            <th className="py-2">País</th>
            <th className="py-2">Ativo</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(gestoras ?? []).map((g) => (
            <tr key={g.id} className="border-b border-line">
              <td className="py-2">{g.nome}</td>
              <td className="py-2 font-mono text-xs text-ink-soft">{g.slug}</td>
              <td className="py-2">{g.pais}</td>
              <td className="py-2">{g.ativo ? "sim" : "não"}</td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/gestoras/${g.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirGestora.bind(null, g.id)}>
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
