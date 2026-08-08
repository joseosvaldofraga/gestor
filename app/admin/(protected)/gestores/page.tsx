import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirGestor } from "./actions";

export const metadata = { title: "Gestores" };

export default async function GestoresPage() {
  const supabase = createAdminClient();
  const { data: gestores } = await supabase
    .from("gestor")
    .select("*")
    .order("nome");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Gestores
        </h1>
        <Link
          href="/admin/gestores/novo"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + novo
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Nome</th>
            <th className="py-2">Slug</th>
            <th className="py-2">Ativo</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(gestores ?? []).map((g) => (
            <tr key={g.id} className="border-b border-line">
              <td className="py-2">{g.nome}</td>
              <td className="py-2 font-mono text-xs text-ink-soft">{g.slug}</td>
              <td className="py-2">{g.ativo ? "sim" : "não"}</td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/gestores/${g.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirGestor.bind(null, g.id)}>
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
