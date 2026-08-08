import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirFundo } from "./actions";

export const metadata = { title: "Fundos" };

export default async function FundosPage() {
  const supabase = createAdminClient();
  const { data: fundos } = await supabase
    .from("fundo")
    .select("*, gestora(nome)")
    .order("nome");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Fundos
        </h1>
        <Link
          href="/admin/fundos/novo"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + novo
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Nome</th>
            <th className="py-2">Gestora</th>
            <th className="py-2">Ativo</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(fundos ?? []).map((f) => (
            <tr key={f.id} className="border-b border-line">
              <td className="py-2">{f.nome}</td>
              <td className="py-2">{f.gestora?.nome}</td>
              <td className="py-2">{f.ativo ? "sim" : "não"}</td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/fundos/${f.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirFundo.bind(null, f.id)}>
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
