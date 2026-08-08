function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.[0] ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

// Regra inviolável 7: nunca foto de gestor — sempre iniciais.
// Tratamento de "selo" (borda), não avatar colorido estilo rede social.
export function Avatar({
  nome,
  size = 40,
}: {
  nome: string;
  size?: number;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent-soft font-mono font-medium text-accent"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      {iniciais(nome)}
    </span>
  );
}
