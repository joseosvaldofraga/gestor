import Link from "next/link";
import { BotaoExcluir } from "@/components/admin/botao-excluir";
import { formatDataCompleta, ROTULO_CARTA_TIPO } from "@/lib/format";
import { createAdminClient } from "@/lib/supabase/admin";
import { excluirCarta } from "./actions";

export const metadata = { title: "Cartas" };

export default async function CartasAdminPage() {
  const supabase = createAdminClient();
  const { data: cartas } = await supabase
    .from("carta")
    .select("*, gestora(nome)")
    .order("data_referencia", { ascending: false })
    .limit(200);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Cartas
        </h1>
        <Link
          href="/admin/cartas/nova"
          className="border border-accent bg-accent-soft px-3 py-1.5 text-sm text-accent"
        >
          + nova
        </Link>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left font-mono text-xs uppercase text-ink-soft">
            <th className="py-2">Título</th>
            <th className="py-2">Gestora</th>
            <th className="py-2">Data</th>
            <th className="py-2">Tipo</th>
            <th className="py-2">Restrita</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {(cartas ?? []).map((c) => (
            <tr key={c.id} className="border-b border-line">
              <td className="py-2">{c.titulo}</td>
              <td className="py-2">{c.gestora?.nome}</td>
              <td className="py-2 font-mono text-xs text-ink-soft">
                {formatDataCompleta(c.data_referencia)}
              </td>
              <td className="py-2 font-mono text-xs text-ink-soft">{ROTULO_CARTA_TIPO[c.tipo]}</td>
              <td className="py-2">{c.restrita ? "sim" : "não"}</td>
              <td className="py-2 text-right">
                <div className="flex justify-end gap-3">
                  <Link href={`/admin/cartas/${c.id}`} className="font-mono text-xs text-accent hover:underline">
                    editar
                  </Link>
                  <form action={excluirCarta.bind(null, c.id)}>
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
