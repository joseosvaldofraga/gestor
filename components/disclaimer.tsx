// Regra inviolável 9 (CLAUDE.md): disclaimer obrigatório em todas as
// páginas. Renderizado uma vez no root layout para garantir cobertura.
export function Disclaimer() {
  return (
    <p className="mx-auto max-w-4xl px-4 py-3 text-center font-mono text-xs text-ink-soft">
      Conteúdo informativo sobre gestores e gestoras de investimento, baseado
      em fontes públicas. Não é recomendação de investimento, análise de
      valor mobiliário ou indicação de compra ou venda de qualquer ativo.
    </p>
  );
}
