import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { ExternalLink } from "@/components/external-link";
import { formatIntervalo, formatMesAno } from "@/lib/format";
import { getGestoraBySlug } from "@/lib/queries";

function formatCnpj(cnpj: string): string {
  return cnpj.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    "$1.$2.$3/$4-$5",
  );
}

export default async function GestoraPage(props: PageProps<"/gestora/[slug]">) {
  const { slug } = await props.params;
  const resultado = await getGestoraBySlug(slug);
  if (!resultado) notFound();

  const { gestora, vinculos, fundos, cartas } = resultado;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-10 flex items-start gap-4">
        <Avatar nome={gestora.nome} size={56} />
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {gestora.nome}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-soft">
            {gestora.pais !== "Brasil" && <span>{gestora.pais}</span>}
            {gestora.cnpj && <span>{formatCnpj(gestora.cnpj)}</span>}
            {gestora.site_url && (
              <ExternalLink href={gestora.site_url} className="hover:text-accent">
                site ↗
              </ExternalLink>
            )}
            {gestora.cartas_url && (
              <ExternalLink href={gestora.cartas_url} className="hover:text-accent">
                cartas oficiais ↗
              </ExternalLink>
            )}
            <ExternalLink href={gestora.fonte_url} className="hover:text-accent">
              fonte ↗
            </ExternalLink>
          </div>
          {gestora.descricao && (
            <p className="mt-3 max-w-xl text-ink-soft">{gestora.descricao}</p>
          )}
        </div>
      </header>

      <section className="mb-12">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-ink-soft">
          Gestores vinculados
        </h2>
        {vinculos.length === 0 ? (
          <p className="text-ink-soft">Nenhum vínculo registrado ainda.</p>
        ) : (
          <ol className="trilha space-y-6">
            {vinculos.map((v) => (
              <li
                key={v.id}
                className="trilha-item"
                data-atual={v.data_fim === null}
              >
                <p className="font-mono text-xs text-ink-soft">
                  {formatIntervalo(v.data_inicio, v.data_fim)}
                </p>
                <p className="font-medium">
                  {v.gestor ? (
                    <Link
                      href={`/gestor/${v.gestor.slug}`}
                      className="text-accent hover:underline"
                    >
                      {v.gestor.nome}
                    </Link>
                  ) : (
                    "gestor removido"
                  )}{" "}
                  · {v.cargo}
                </p>
                <ExternalLink
                  href={v.fonte_url}
                  className="font-mono text-xs text-ink-soft hover:text-accent"
                >
                  fonte ↗
                </ExternalLink>
              </li>
            ))}
          </ol>
        )}
      </section>

      {fundos.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-ink-soft">
            Fundos
          </h2>
          <ul className="space-y-2">
            {fundos.map((f) => (
              <li key={f.id} className="border-b border-line pb-2">
                <p className="font-medium">{f.nome}</p>
                {(f.tipo || f.publico_alvo) && (
                  <p className="font-mono text-xs text-ink-soft">
                    {[f.tipo, f.publico_alvo].filter(Boolean).join(" · ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {cartas.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Cartas recentes
            </h2>
            <Link
              href={`/cartas?gestora=${gestora.slug}`}
              className="font-mono text-xs text-accent hover:underline"
            >
              ver todas →
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {cartas.map((c) => (
              <li key={c.id} className="py-3">
                <ExternalLink
                  href={c.url_original}
                  className="font-medium hover:text-accent"
                >
                  {c.titulo}
                </ExternalLink>
                <p className="font-mono text-xs text-ink-soft">
                  {formatMesAno(c.data_referencia)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
