import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata = { title: "Admin" };

async function contagens() {
  const supabase = createAdminClient();
  const tabelas = [
    "gestora",
    "gestor",
    "vinculo",
    "fundo",
    "carta",
    "link_externo",
  ] as const;

  const resultados = await Promise.all(
    tabelas.map((t) =>
      supabase.from(t).select("*", { count: "exact", head: true }),
    ),
  );

  const { count: correcoesPendentes } = await supabase
    .from("correcao")
    .select("*", { count: "exact", head: true })
    .eq("status", "novo");

  return {
    contagem: Object.fromEntries(
      tabelas.map((t, i) => [t, resultados[i].count ?? 0]),
    ) as Record<(typeof tabelas)[number], number>,
    correcoesPendentes: correcoesPendentes ?? 0,
  };
}

const CARDS = [
  { chave: "gestora", label: "Gestoras", href: "/admin/gestoras" },
  { chave: "gestor", label: "Gestores", href: "/admin/gestores" },
  { chave: "vinculo", label: "Vínculos", href: "/admin/vinculos" },
  { chave: "fundo", label: "Fundos", href: "/admin/fundos" },
  { chave: "carta", label: "Cartas", href: "/admin/cartas" },
  { chave: "link_externo", label: "Links externos", href: "/admin/links" },
] as const;

export default async function AdminDashboard() {
  const { contagem, correcoesPendentes } = await contagens();

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        Painel
      </h1>

      {correcoesPendentes > 0 && (
        <p className="mb-6 border border-warm bg-warm-soft px-4 py-2 text-sm text-warm">
          {correcoesPendentes} correção(ões) aguardando triagem. Fila ainda
          não tem tela própria — consultar direto no banco por enquanto.
        </p>
      )}

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CARDS.map((c) => (
          <li key={c.chave}>
            <Link
              href={c.href}
              className="block border border-line bg-surface p-4 hover:border-accent"
            >
              <p className="font-mono text-2xl">{contagem[c.chave]}</p>
              <p className="text-sm text-ink-soft">{c.label}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
