import Link from "next/link";
import { Badge } from "@/components/badge";
import { ExternalLink } from "@/components/external-link";
import { formatDataCompleta, ROTULO_CARTA_TIPO } from "@/lib/format";
import {
  getCartas,
  getOpcoesFiltroCartas,
  type CartaComGestora,
  type FiltroCartas,
} from "@/lib/queries";

export const metadata = { title: "Cartas" };

const POR_PAGINA = 30;

function primeiro(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function CartasPage(props: PageProps<"/cartas">) {
  const sp = await props.searchParams;
  const filtro: FiltroCartas = {
    gestoraSlug: primeiro(sp.gestora) || undefined,
    gestorSlug: primeiro(sp.gestor) || undefined,
    pais: primeiro(sp.pais) || undefined,
    ano: primeiro(sp.ano) ? Number(primeiro(sp.ano)) : undefined,
    tipo: (primeiro(sp.tipo) as FiltroCartas["tipo"]) || undefined,
    pagina: primeiro(sp.pagina) ? Number(primeiro(sp.pagina)) : 1,
  };

  const [{ cartas, total }, { gestoras, gestores, paises }] = await Promise.all([
    getCartas(filtro),
    getOpcoesFiltroCartas(),
  ]);

  const pagina = filtro.pagina ?? 1;
  const totalPaginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const filtroAtivo = Boolean(
    filtro.gestoraSlug || filtro.gestorSlug || filtro.pais || filtro.tipo || filtro.ano,
  );
  const grupos = agruparPorAno(cartas);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Cartas
        </h1>
        <p className="font-mono text-xs text-ink-soft">
          {total} carta{total === 1 ? "" : "s"}
        </p>
      </div>

      <form
        method="get"
        className="mb-8 grid grid-cols-2 gap-3 border border-line bg-surface p-4 font-mono text-sm sm:grid-cols-5"
      >
        <select name="gestora" defaultValue={filtro.gestoraSlug ?? ""} className="border border-line bg-paper px-2 py-1.5">
          <option value="">Gestora</option>
          {gestoras.map((g) => (
            <option key={g.slug} value={g.slug}>{g.nome}</option>
          ))}
        </select>
        <select name="gestor" defaultValue={filtro.gestorSlug ?? ""} className="border border-line bg-paper px-2 py-1.5">
          <option value="">Gestor</option>
          {gestores.map((g) => (
            <option key={g.slug} value={g.slug}>{g.nome}</option>
          ))}
        </select>
        <select name="pais" defaultValue={filtro.pais ?? ""} className="border border-line bg-paper px-2 py-1.5">
          <option value="">País</option>
          {paises.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select name="tipo" defaultValue={filtro.tipo ?? ""} className="border border-line bg-paper px-2 py-1.5">
          <option value="">Tipo</option>
          {Object.entries(ROTULO_CARTA_TIPO).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>{rotulo}</option>
          ))}
        </select>
        <input
          type="number"
          name="ano"
          placeholder="Ano"
          defaultValue={filtro.ano ?? ""}
          className="border border-line bg-paper px-2 py-1.5"
        />
        <div className="col-span-2 flex items-center gap-3 sm:col-span-5">
          <button
            type="submit"
            className="flex-1 border border-accent bg-accent-soft px-2 py-1.5 text-accent"
          >
            Filtrar
          </button>
          {filtroAtivo && (
            <Link href="/cartas" className="text-ink-soft hover:text-accent">
              limpar
            </Link>
          )}
        </div>
      </form>

      {cartas.length === 0 ? (
        <p className="text-ink-soft">
          {filtroAtivo
            ? "Nenhuma carta encontrada com esses filtros."
            : "Nenhuma carta cadastrada ainda."}
        </p>
      ) : (
        <div className="flex flex-col gap-8">
          {grupos.map(([ano, doAno]) => (
            <section key={ano}>
              <h2 className="mb-2 font-mono text-xs text-ink-soft">{ano}</h2>
              <ul className="divide-y divide-line">
                {doAno.map((c) => (
                  <li key={c.id} className="flex items-start gap-3 py-3">
                    <Badge>{ROTULO_CARTA_TIPO[c.tipo]}</Badge>
                    <div className="min-w-0">
                      <ExternalLink href={c.url_original} className="font-medium hover:text-accent">
                        {c.titulo}
                      </ExternalLink>
                      <p className="font-mono text-xs text-ink-soft">
                        {formatDataCompleta(c.data_referencia)}
                        {c.gestora && (
                          <>
                            {" · "}
                            <Link href={`/gestora/${c.gestora.slug}`} className="hover:text-accent">
                              {c.gestora.nome}
                            </Link>
                            {c.gestora.pais !== "Brasil" && ` · ${c.gestora.pais}`}
                          </>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {totalPaginas > 1 && (
        <nav className="mt-8 flex justify-between font-mono text-sm">
          {pagina > 1 ? (
            <Link href={paginaHref(sp, pagina - 1)} className="text-accent hover:underline">
              ← anterior
            </Link>
          ) : <span />}
          <span className="text-ink-soft">{pagina} / {totalPaginas}</span>
          {pagina < totalPaginas ? (
            <Link href={paginaHref(sp, pagina + 1)} className="text-accent hover:underline">
              próxima →
            </Link>
          ) : <span />}
        </nav>
      )}
    </div>
  );
}

function paginaHref(sp: Record<string, string | string[] | undefined>, pagina: number) {
  const params = new URLSearchParams();
  for (const [chave, valor] of Object.entries(sp)) {
    if (chave === "pagina" || !valor) continue;
    params.set(chave, primeiro(valor)!);
  }
  params.set("pagina", String(pagina));
  return `/cartas?${params.toString()}`;
}

// Cartas já chegam ordenadas por data_referencia desc — só precisa
// quebrar em grupos consecutivos por ano, sem reordenar nada.
function agruparPorAno(cartas: CartaComGestora[]): [string, CartaComGestora[]][] {
  const grupos: [string, CartaComGestora[]][] = [];
  for (const c of cartas) {
    const ano = c.data_referencia.slice(0, 4);
    const grupoAtual = grupos[grupos.length - 1];
    if (grupoAtual && grupoAtual[0] === ano) {
      grupoAtual[1].push(c);
    } else {
      grupos.push([ano, [c]]);
    }
  }
  return grupos;
}
