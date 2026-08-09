import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/types";

export type Gestora = Tables<"gestora">;
export type Gestor = Tables<"gestor">;
export type Fundo = Tables<"fundo">;
export type Carta = Tables<"carta">;
export type LinkExterno = Tables<"link_externo">;

export type VinculoComGestora = Tables<"vinculo"> & {
  gestora: Pick<Gestora, "id" | "slug" | "nome"> | null;
};

export type VinculoComGestor = Tables<"vinculo"> & {
  gestor: Pick<Gestor, "id" | "slug" | "nome"> | null;
};

export type CartaComGestora = Carta & {
  gestora: Pick<Gestora, "slug" | "nome" | "pais"> | null;
};

export async function getOpcoesFiltroCartas() {
  const supabase = await createClient();
  const [{ data: gestoras }, { data: gestores }, { data: paisesRaw }] =
    await Promise.all([
      supabase.from("gestora").select("slug, nome").eq("ativo", true).order("nome"),
      supabase.from("gestor").select("slug, nome").eq("ativo", true).order("nome"),
      supabase.from("gestora").select("pais").eq("ativo", true).order("pais"),
    ]);
  const paises = [...new Set((paisesRaw ?? []).map((p) => p.pais))];
  return { gestoras: gestoras ?? [], gestores: gestores ?? [], paises };
}

export async function getGestorasDestaque(limit = 24) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gestora")
    .select("*")
    .eq("ativo", true)
    .order("nome")
    .limit(limit);
  return data ?? [];
}

export async function getGestoraBySlug(slug: string) {
  const supabase = await createClient();

  const { data: gestora } = await supabase
    .from("gestora")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!gestora) return null;

  const [{ data: vinculos }, { data: fundos }, { data: cartas }] =
    await Promise.all([
      supabase
        .from("vinculo")
        .select("*, gestor(id, slug, nome)")
        .eq("gestora_id", gestora.id)
        .order("data_inicio", { ascending: false }),
      supabase
        .from("fundo")
        .select("*")
        .eq("gestora_id", gestora.id)
        .eq("ativo", true)
        .order("nome"),
      supabase
        .from("carta")
        .select("*")
        .eq("gestora_id", gestora.id)
        .order("data_referencia", { ascending: false })
        .limit(10),
    ]);

  return {
    gestora,
    vinculos: (vinculos ?? []) as VinculoComGestor[],
    fundos: fundos ?? [],
    cartas: cartas ?? [],
  };
}

// Entre os vínculos de um gestor, a gestora "atual" é a que não tem
// data_fim; se não houver nenhuma em aberto, usa a mais recente encerrada.
// É o que ancora "fundos" e "índice de cartas" na página do gestor —
// vínculos passados continuam visíveis na trilha, mas não geram essas
// seções para gestoras onde ele não está mais.
function gestoraAtual(vinculos: VinculoComGestora[]) {
  const aberto = vinculos.find((v) => v.data_fim === null);
  if (aberto) return aberto.gestora;
  const [maisRecente] = [...vinculos].sort((a, b) =>
    (b.data_fim ?? "").localeCompare(a.data_fim ?? ""),
  );
  return maisRecente?.gestora ?? null;
}

export async function getGestorBySlug(slug: string) {
  const supabase = await createClient();

  const { data: gestor } = await supabase
    .from("gestor")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!gestor) return null;

  const [{ data: vinculos }, { data: links }] = await Promise.all([
    supabase
      .from("vinculo")
      .select("*, gestora(id, slug, nome)")
      .eq("gestor_id", gestor.id)
      .order("data_inicio", { ascending: false }),
    supabase
      .from("link_externo")
      .select("*")
      .eq("gestor_id", gestor.id)
      .order("data", { ascending: false, nullsFirst: false }),
  ]);

  const vinculosTyped = (vinculos ?? []) as VinculoComGestora[];
  const atual = gestoraAtual(vinculosTyped);

  const [{ data: fundos }, { data: cartas }] = await Promise.all([
    atual
      ? supabase
          .from("fundo")
          .select("*")
          .eq("gestora_id", atual.id)
          .eq("ativo", true)
          .order("nome")
      : Promise.resolve({ data: [] as Fundo[] }),
    atual
      ? supabase
          .from("carta")
          .select("*")
          .eq("gestora_id", atual.id)
          .order("data_referencia", { ascending: false })
          .limit(10)
      : Promise.resolve({ data: [] as Carta[] }),
  ]);

  return {
    gestor,
    vinculos: vinculosTyped,
    gestoraAtual: atual,
    fundos: fundos ?? [],
    cartas: cartas ?? [],
    links: links ?? [],
  };
}

export type FiltroCartas = {
  gestoraSlug?: string;
  gestorSlug?: string;
  pais?: string;
  ano?: number;
  tipo?: Carta["tipo"];
  pagina?: number;
};

const CARTAS_POR_PAGINA = 30;

export async function getCartas(filtro: FiltroCartas) {
  const supabase = await createClient();

  let gestoraIdDoGestor: string | null | undefined;
  if (filtro.gestorSlug) {
    const resultado = await getGestorBySlug(filtro.gestorSlug);
    gestoraIdDoGestor = resultado?.gestoraAtual?.id ?? null;
    // Gestor existe mas está sem gestora atual (ou não existe): não há
    // como ter carta associada — devolve lista vazia sem consultar carta.
    if (!gestoraIdDoGestor) return { cartas: [], total: 0 };
  }

  // gestora!inner é seguro mesmo sem filtro por gestora: carta.gestora_id
  // nunca é nulo, então o inner join nunca exclui uma carta que um left
  // join incluiria — só habilita filtrar por gestora.slug abaixo.
  let query = supabase
    .from("carta")
    .select("*, gestora!inner(slug, nome, pais)", { count: "exact" })
    .order("data_referencia", { ascending: false });

  if (filtro.gestoraSlug) {
    query = query.eq("gestora.slug", filtro.gestoraSlug);
  }
  if (filtro.pais) {
    query = query.eq("gestora.pais", filtro.pais);
  }
  if (gestoraIdDoGestor) {
    query = query.eq("gestora_id", gestoraIdDoGestor);
  }
  if (filtro.ano) {
    query = query
      .gte("data_referencia", `${filtro.ano}-01-01`)
      .lt("data_referencia", `${filtro.ano + 1}-01-01`);
  }
  if (filtro.tipo) {
    query = query.eq("tipo", filtro.tipo);
  }

  const pagina = filtro.pagina ?? 1;
  const de = (pagina - 1) * CARTAS_POR_PAGINA;
  const ate = de + CARTAS_POR_PAGINA - 1;
  query = query.range(de, ate);

  const { data, count } = await query;
  return { cartas: (data ?? []) as CartaComGestora[], total: count ?? 0 };
}

export type ResultadoBusca = {
  tipo: "gestor" | "gestora" | "fundo" | "carta";
  titulo: string;
  subtitulo?: string;
  href: string;
};

export async function buscar(termo: string): Promise<ResultadoBusca[]> {
  const supabase = await createClient();
  const opts = { type: "websearch" as const, config: "portuguese_unaccent" };

  const [gestoras, gestores, fundos, cartas] = await Promise.all([
    supabase
      .from("gestora")
      .select("slug, nome")
      .textSearch("busca", termo, opts)
      .limit(8),
    supabase
      .from("gestor")
      .select("slug, nome")
      .textSearch("busca", termo, opts)
      .limit(8),
    supabase
      .from("fundo")
      .select("nome, gestora:gestora_id(slug, nome)")
      .textSearch("busca", termo, opts)
      .limit(8),
    supabase
      .from("carta")
      .select("titulo, url_original, gestora:gestora_id(slug, nome)")
      .textSearch("busca", termo, opts)
      .limit(8),
  ]);

  const resultados: ResultadoBusca[] = [];

  for (const g of gestoras.data ?? []) {
    resultados.push({ tipo: "gestora", titulo: g.nome, href: `/gestora/${g.slug}` });
  }
  for (const g of gestores.data ?? []) {
    resultados.push({ tipo: "gestor", titulo: g.nome, href: `/gestor/${g.slug}` });
  }
  for (const f of fundos.data ?? []) {
    const gestora = f.gestora as unknown as Pick<Gestora, "slug" | "nome"> | null;
    resultados.push({
      tipo: "fundo",
      titulo: f.nome,
      subtitulo: gestora?.nome,
      href: gestora ? `/gestora/${gestora.slug}` : "/cartas",
    });
  }
  for (const c of cartas.data ?? []) {
    const gestora = c.gestora as unknown as Pick<Gestora, "slug" | "nome"> | null;
    resultados.push({
      tipo: "carta",
      titulo: c.titulo,
      subtitulo: gestora?.nome,
      href: gestora ? `/gestora/${gestora.slug}` : "/cartas",
    });
  }

  return resultados;
}
