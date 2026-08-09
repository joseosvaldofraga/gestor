export const metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        Sobre o Rastro
      </h1>

      <div className="flex flex-col gap-6 text-ink-soft [&_strong]:text-ink [&_a]:text-accent [&_a]:hover:underline">
        <p>
          Rastro é uma biblioteca curada de gestores de investimento. A tese é
          simples: <strong>você compra a cota, mas o que está comprando de
          fato é o gestor</strong> — a pessoa que toma as decisões, com quem
          ela já trabalhou e o que ela publica.
        </p>

        <p>
          Por isso a entidade central aqui não é o fundo, é o{" "}
          <strong>gestor</strong>: sua trajetória entre gestoras ao longo do
          tempo, os fundos que administra hoje, e um índice de cartas com
          link direto para a fonte original.
        </p>

        <div>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-soft">
            O que o Rastro faz
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Reconstrói a trajetória de um gestor entre gestoras, com data de início e fim de cada vínculo</li>
            <li>Lista os fundos e o índice cronológico de cartas de cada gestora</li>
            <li>Aponta, para cada fato publicado, a fonte pública de onde ele veio</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-soft">
            O que o Rastro nunca faz
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Nunca hospeda o PDF de uma carta — só a URL de origem, aberta em nova aba</li>
            <li>Nunca armazena, resume ou parafraseia o conteúdo de uma carta</li>
            <li>Nunca mostra rentabilidade, cotação ou qualquer dado de performance</li>
            <li>Nunca publica carta de fundo restrito a investidor qualificado</li>
            <li>Nunca dá nota, ranking ou opinião sobre gestor, gestora ou fundo — só fato contável e verificável</li>
            <li>Nunca publica foto de gestor — só iniciais</li>
          </ul>
        </div>

        <p>
          Todo cadastro precisa de uma fonte pública verificável — registro
          na CVM ou ANBIMA, site oficial da gestora ou material
          institucional. Sem fonte, o dado não entra.
        </p>
      </div>
    </div>
  );
}
