import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { buscar, getGestorasDestaque } from "@/lib/queries";

const ROTULO_TIPO = {
  gestor: "Gestor",
  gestora: "Gestora",
  fundo: "Fundo",
  carta: "Carta",
} as const;

export default async function Home(props: PageProps<"/">) {
  const searchParams = await props.searchParams;
  const termo =
    typeof searchParams.q === "string" ? searchParams.q.trim() : "";

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <section className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-wide text-accent">
          Rastro
        </p>
        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
          &ldquo;Você compra a cota, você compra o gestor.&rdquo;
        </h1>
        <p className="mt-4 text-ink-soft">
          Biblioteca curada de gestores de investimento: trajetória, fundos e
          o índice de cartas — sempre com link para a fonte original. Sem
          resumo, sem nota, sem rentabilidade.
        </p>
      </section>

      <hr className="regua-picotada mb-10" />

      {termo ? (
        <ResultadosBusca termo={termo} />
      ) : (
        <GestorasDestaque />
      )}
    </div>
  );
}

async function ResultadosBusca({ termo }: { termo: string }) {
  const resultados = await buscar(termo);

  return (
    <section>
      <h2 className="mb-4 font-mono text-sm text-ink-soft">
        {resultados.length
          ? `${resultados.length} resultado(s) para "${termo}"`
          : `Nada encontrado para "${termo}"`}
      </h2>
      <ul className="divide-y divide-line">
        {resultados.map((r, i) => (
          <li key={i}>
            <Link
              href={r.href}
              className="flex items-center gap-3 py-3 hover:text-accent"
            >
              <Badge>{ROTULO_TIPO[r.tipo]}</Badge>
              <span className="font-medium">{r.titulo}</span>
              {r.subtitulo && (
                <span className="text-sm text-ink-soft">{r.subtitulo}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function GestorasDestaque() {
  const gestoras = await getGestorasDestaque();

  if (gestoras.length === 0) {
    return (
      <p className="text-ink-soft">
        Nenhuma gestora cadastrada ainda.
      </p>
    );
  }

  return (
    <section>
      <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-ink-soft">
        Gestoras
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {gestoras.map((g) => (
          <li key={g.id} className="rounded-sm border border-line bg-surface">
            <Link
              href={`/gestora/${g.slug}`}
              className="flex items-center gap-3 p-4 hover:bg-accent-soft"
            >
              <Avatar nome={g.nome} />
              <span>
                <span className="font-medium">{g.nome}</span>
                {g.pais !== "Brasil" && (
                  <span className="block font-mono text-xs text-ink-soft">{g.pais}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
