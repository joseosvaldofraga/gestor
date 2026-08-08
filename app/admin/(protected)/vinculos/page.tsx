import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { formatIntervalo } from "@/lib/format";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirVinculo } from "./actions";

export const metadata = { title: "Vínculos" };

export default async function VinculosPage() {
  const supabase = createAdminClient();
  const { data: vinculos } = await supabase
    .from("vinculo")
    .select("*, gestor(nome), gestora(nome)")
    .order("data_inicio", { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Vínculos
        </h1>
        <Link
          href="/admin/vinculos/novo"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + novo
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Gestor</th>
            <th className="py-2">Gestora</th>
            <th className="py-2">Cargo</th>
            <th className="py-2">Período</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(vinculos ?? []).map((v) => (
            <tr key={v.id} className="border-b border-line">
              <td className="py-2">{v.gestor?.nome}</td>
              <td className="py-2">{v.gestora?.nome}</td>
              <td className="py-2">{v.cargo}</td>
              <td className="py-2 font-mono text-xs text-ink-soft">
                {formatIntervalo(v.data_inicio, v.data_fim)}
              </td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/vinculos/${v.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirVinculo.bind(null, v.id)}>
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
