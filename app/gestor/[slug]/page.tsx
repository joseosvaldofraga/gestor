import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { ExternalLink } from "@/components/external-link";
import { formatIntervalo, formatMesAno, ROTULO_LINK_TIPO } from "@/lib/format";
import { getGestorBySlug } from "@/lib/queries";

export default async function GestorPage(props: PageProps<"/gestor/[slug]">) {
  const { slug } = await props.params;
  const resultado = await getGestorBySlug(slug);
  if (!resultado) notFound();

  const { gestor, vinculos, gestoraAtual, fundos, cartas, links } = resultado;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-10 flex items-start gap-4">
        <Avatar nome={gestor.nome} size={56} />
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {gestor.nome}
          </h1>
          {gestoraAtual && (
            <p className="mt-1 text-ink-soft">
              Atualmente em{" "}
              <Link
                href={`/gestora/${gestoraAtual.slug}`}
                className="text-accent hover:underline"
              >
                {gestoraAtual.nome}
              </Link>
            </p>
          )}
          <p className="mt-2">
            <ExternalLink
              href={gestor.fonte_url}
              className="font-mono text-xs text-ink-soft hover:text-accent"
            >
              fonte ↗
            </ExternalLink>
          </p>
        </div>
      </header>

      {(gestor.x_handle || gestor.linkedin_url || gestor.substack_url) && (
        <section className="mb-10 flex flex-wrap gap-3 font-mono text-sm">
          {gestor.x_handle && (
            <ExternalLink
              href={`https://x.com/${gestor.x_handle.replace(/^@/, "")}`}
              className="text-ink-soft hover:text-accent"
            >
              @{gestor.x_handle.replace(/^@/, "")}
            </ExternalLink>
          )}
          {gestor.linkedin_url && (
            <ExternalLink
              href={gestor.linkedin_url}
              className="text-ink-soft hover:text-accent"
            >
              LinkedIn ↗
            </ExternalLink>
          )}
          {gestor.substack_url && (
            <ExternalLink
              href={gestor.substack_url}
              className="text-ink-soft hover:text-accent"
            >
              Substack ↗
            </ExternalLink>
          )}
        </section>
      )}

      <section className="mb-12">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-ink-soft">
          Trajetória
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
                  {v.cargo} ·{" "}
                  {v.gestora ? (
                    <Link
                      href={`/gestora/${v.gestora.slug}`}
                      className="text-accent hover:underline"
                    >
                      {v.gestora.nome}
                    </Link>
                  ) : (
                    "gestora removida"
                  )}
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
            Fundos que gere hoje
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

      {links.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-ink-soft">
            Entrevistas e aparições
          </h2>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.id} className="flex items-start gap-3">
                <Badge tone="warm">{ROTULO_LINK_TIPO[l.tipo]}</Badge>
                <div>
                  <ExternalLink
                    href={l.url}
                    className="font-medium hover:text-accent"
                  >
                    {l.titulo}
                  </ExternalLink>
                  {l.data && (
                    <p className="font-mono text-xs text-ink-soft">
                      {formatMesAno(l.data)}
                    </p>
                  )}
                </div>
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
              href={`/cartas?gestor=${gestor.slug}`}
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
