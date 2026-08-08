-- ============================================================================
-- Rastro — schema inicial (Fase 1)
-- Fonte de verdade do modelo: CLAUDE.md
--
-- Regras legais que este schema precisa respeitar (ver CLAUDE.md § Regras
-- invioláveis):
--   5. carta.restrita = true NUNCA pode ser lida por anon/authenticated
--      (nem a linha, nem a url_original). Só service_role (bypassa RLS).
--   8. Todo fato sobre pessoa/gestora/fundo precisa de fonte_url.
--   Quando em dúvida se uma carta é restrita, o default é restrita = true.
--
-- Revisado por um segundo agente (modelo Opus) contra as regras invioláveis
-- e testado em Postgres real antes de aplicar — ver histórico do projeto.
-- Os pontos abaixo marcados "defesa em profundidade" vieram dessa revisão.
-- ============================================================================

create schema if not exists extensions;
create extension if not exists unaccent with schema extensions;
-- gen_random_uuid() é core do Postgres desde a v13 — não precisa de pgcrypto.

-- Configuração de busca full-text em português, insensível a acento.
create text search configuration portuguese_unaccent (copy = portuguese);
alter text search configuration portuguese_unaccent
  alter mapping for hword, hword_part, word
  with extensions.unaccent, portuguese_stem;

-- ----------------------------------------------------------------------------
-- Enums
-- ----------------------------------------------------------------------------

create type carta_tipo as enum ('mensal', 'trimestral', 'anual', 'especial');

create type link_externo_tipo as enum ('podcast', 'entrevista', 'perfil', 'evento');

create type correcao_tipo as enum (
  'dado_errado', 'link_quebrado', 'perfil_errado', 'remocao'
);

create type correcao_entidade_tipo as enum (
  'gestor', 'gestora', 'fundo', 'carta', 'link_externo'
);

create type correcao_status as enum ('novo', 'analisando', 'aplicado', 'rejeitado');

-- Regex compartilhada pelo convite do CLAUDE.md: "slugs sem acento,
-- minúsculos, com hífen".
create domain slug as text check (value ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

-- Fonte pública verificável (regra 8): exige https, domínio com pelo menos
-- um ponto, e bloqueia espaço/aspas/`<>` (evita quebra de atributo HTML e
-- fontes "vazias" como só `https://`).
-- Corpo em aspas simples (em vez de $$...$$) de propósito: editores web
-- de SQL às vezes corrompem `$$` no copiar/colar.
create function is_public_url(u text) returns boolean
language sql immutable as
  'select lower(u) ~ ''^https://[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+(/.*)?$'' and u !~ ''[[:space:]"<>]''';

-- ----------------------------------------------------------------------------
-- gestora
-- ----------------------------------------------------------------------------

create table gestora (
  id uuid primary key default gen_random_uuid(),
  slug slug not null unique,
  nome text not null check (char_length(nome) <= 200),
  cnpj text unique check (cnpj ~ '^[0-9]{14}$'),
  site_url text check (is_public_url(site_url)),
  cartas_url text check (is_public_url(cartas_url)),
  descricao text check (descricao is null or char_length(descricao) <= 2000),
  -- Regra 8 / "Ao adicionar dados": fonte pública do cadastro em si
  -- (existência, CNPJ, nome). Fontes por campo específico (ex: um dado
  -- pontual da descrição) continuam podendo ir para correcao.fonte_url.
  fonte_url text not null check (is_public_url(fonte_url)),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  busca tsvector generated always as (
    to_tsvector('portuguese_unaccent', coalesce(nome, ''))
  ) stored
);

create index gestora_busca_idx on gestora using gin (busca);

-- ----------------------------------------------------------------------------
-- gestor
-- ----------------------------------------------------------------------------

create table gestor (
  id uuid primary key default gen_random_uuid(),
  slug slug not null unique,
  nome text not null check (char_length(nome) <= 200),
  x_handle text,
  linkedin_url text check (is_public_url(linkedin_url)),
  substack_url text check (is_public_url(substack_url)),
  -- Regra 8: fonte pública de que essa pessoa existe e é quem dizemos que é
  -- (ex: página "quem somos" da gestora, perfil CVM). Perfis sociais
  -- individuais com fonte própria podem ir em link_externo (tipo='perfil').
  fonte_url text not null check (is_public_url(fonte_url)),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  busca tsvector generated always as (
    to_tsvector('portuguese_unaccent', coalesce(nome, ''))
  ) stored
);
-- Nunca adicionar coluna de foto/avatar de upload aqui (regra 7) —
-- avatar é gerado no client a partir das iniciais.

create index gestor_busca_idx on gestor using gin (busca);

-- ----------------------------------------------------------------------------
-- vinculo — a tabela mais valiosa do sistema: trajetória do gestor.
-- ----------------------------------------------------------------------------

create table vinculo (
  id uuid primary key default gen_random_uuid(),
  gestor_id uuid not null references gestor (id) on delete cascade,
  gestora_id uuid not null references gestora (id) on delete cascade,
  cargo text not null check (char_length(cargo) <= 200),
  data_inicio date not null,
  data_fim date,
  fonte_url text not null check (is_public_url(fonte_url)),
  criado_em timestamptz not null default now(),
  constraint vinculo_datas_check check (data_fim is null or data_fim >= data_inicio)
);

create index vinculo_gestor_idx on vinculo (gestor_id);
create index vinculo_gestora_idx on vinculo (gestora_id);

-- ----------------------------------------------------------------------------
-- fundo
-- ----------------------------------------------------------------------------

create table fundo (
  id uuid primary key default gen_random_uuid(),
  gestora_id uuid not null references gestora (id) on delete cascade,
  nome text not null check (char_length(nome) <= 200),
  tipo text check (tipo is null or char_length(tipo) <= 100),
  publico_alvo text check (publico_alvo is null or char_length(publico_alvo) <= 100),
  fonte_url text not null check (is_public_url(fonte_url)),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  busca tsvector generated always as (
    to_tsvector('portuguese_unaccent', coalesce(nome, ''))
  ) stored,
  -- Permite a FK composta de carta.fundo_id abaixo, garantindo que uma
  -- carta só referencie um fundo da MESMA gestora.
  constraint fundo_id_gestora_uniq unique (id, gestora_id)
);

create index fundo_gestora_idx on fundo (gestora_id);
create index fundo_busca_idx on fundo using gin (busca);

-- ----------------------------------------------------------------------------
-- carta — nunca guarda o conteúdo, só o ponteiro (regras 1, 2, 3, 5).
-- ----------------------------------------------------------------------------

create table carta (
  id uuid primary key default gen_random_uuid(),
  gestora_id uuid not null references gestora (id) on delete cascade,
  fundo_id uuid,
  titulo text not null check (char_length(titulo) <= 200),
  data_referencia date not null,
  url_original text not null unique check (is_public_url(url_original)),
  tipo carta_tipo not null,
  -- Default true de propósito: "quando houver dúvida se uma carta é de
  -- fundo restrito, marque restrita = true por padrão" (CLAUDE.md).
  restrita boolean not null default true,
  verificada_em timestamptz,
  criado_em timestamptz not null default now(),
  busca tsvector generated always as (
    to_tsvector('portuguese_unaccent', coalesce(titulo, ''))
  ) stored,
  -- Composta em vez de simples: impede uma carta apontar para um fundo de
  -- OUTRA gestora (bug encontrado na revisão).
  constraint carta_fundo_gestora_fk
    foreign key (fundo_id, gestora_id) references fundo (id, gestora_id)
    on delete set null
);

create index carta_gestora_idx on carta (gestora_id);
create index carta_fundo_idx on carta (fundo_id);
-- Parcial: casa com a policy de RLS (só carta pública é listada em /cartas).
create index carta_publica_data_idx on carta (data_referencia desc) where restrita = false;
create index carta_busca_idx on carta using gin (busca);

-- Defesa em profundidade para a regra 5: mesmo que um bug em código do app
-- use por engano o client de service_role (que bypassa RLS) numa leitura
-- pública, ler através desta view em vez da tabela ainda barra restrita.
-- security_invoker faz a view respeitar o role de quem consulta, não do
-- dono — sem isso a proteção seria só decorativa.
create view carta_publica with (security_invoker = true) as
  select id, gestora_id, fundo_id, titulo, data_referencia, url_original,
         tipo, verificada_em, criado_em
  from carta
  where restrita = false;

-- ----------------------------------------------------------------------------
-- link_externo
-- ----------------------------------------------------------------------------

create table link_externo (
  id uuid primary key default gen_random_uuid(),
  gestor_id uuid not null references gestor (id) on delete cascade,
  tipo link_externo_tipo not null,
  titulo text not null check (char_length(titulo) <= 300),
  url text not null check (is_public_url(url)),
  data date,
  fonte_url text not null check (is_public_url(fonte_url)),
  criado_em timestamptz not null default now()
);

create index link_externo_gestor_idx on link_externo (gestor_id);

-- ----------------------------------------------------------------------------
-- follow — dono da linha é o próprio usuário autenticado.
-- ----------------------------------------------------------------------------

create table follow (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  gestor_id uuid references gestor (id) on delete cascade,
  gestora_id uuid references gestora (id) on delete cascade,
  criado_em timestamptz not null default now(),
  constraint follow_alvo_unico check (
    (gestor_id is not null and gestora_id is null)
    or (gestor_id is null and gestora_id is not null)
  )
);

create index follow_user_idx on follow (user_id);
-- FKs com on delete cascade precisam de índice próprio, senão apagar um
-- gestor/gestora varre follow inteira (bug encontrado na revisão).
create index follow_gestor_idx on follow (gestor_id) where gestor_id is not null;
create index follow_gestora_idx on follow (gestora_id) where gestora_id is not null;
-- Índices únicos parciais: NULLs não colidem em unique constraint normal,
-- então um unique(user_id, gestor_id) comum não bloquearia duplicidade
-- quando gestor_id é null (linhas de follow de gestora).
create unique index follow_user_gestor_uniq
  on follow (user_id, gestor_id) where gestor_id is not null;
create unique index follow_user_gestora_uniq
  on follow (user_id, gestora_id) where gestora_id is not null;

-- ----------------------------------------------------------------------------
-- correcao — único insert público do sistema.
--
-- entidade_id é uma FK "polimórfica" sem constraint de integridade de
-- propósito: uma FK real (ou trigger de validação) viraria um oráculo de
-- existência, permitindo a alguém testar se um uuid de carta restrita
-- existe pelo tipo de erro retornado. O custo é permitir lixo/poluição em
-- entidade_id, aceitável porque não há policy de select pública nesta
-- tabela — só o admin (service_role) lê, e deve sempre filtrar também por
-- entidade_tipo ao fazer join, nunca confiar em entidade_id sozinho.
-- ----------------------------------------------------------------------------

create table correcao (
  id uuid primary key default gen_random_uuid(),
  entidade_tipo correcao_entidade_tipo not null,
  entidade_id uuid not null,
  tipo correcao_tipo not null,
  descricao text not null check (char_length(descricao) between 10 and 2000),
  fonte_url text not null check (is_public_url(fonte_url)),
  email text check (email is null or char_length(email) <= 254),
  status correcao_status not null default 'novo',
  criada_em timestamptz not null default now()
);

create index correcao_status_idx on correcao (status);
create index correcao_entidade_idx on correcao (entidade_tipo, entidade_id);

-- ----------------------------------------------------------------------------
-- envio_log — dedup de e-mails de alerta. Uso interno, nunca lido por
-- anon/authenticated.
-- ----------------------------------------------------------------------------

create table envio_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  carta_id uuid not null references carta (id) on delete cascade,
  enviado_em timestamptz not null default now(),
  unique (user_id, carta_id)
);

-- (user_id, carta_id) já cobre lookup por user_id — sem índice extra.
create index envio_log_carta_idx on envio_log (carta_id);

-- ============================================================================
-- Row Level Security + GRANTs
--
-- RLS só é avaliada DEPOIS do privilégio de tabela: sem GRANT, a policy
-- nunca chega a rodar e a API inteira retorna "permission denied" (bug
-- bloqueante encontrado na revisão — supabase/config.toml deste projeto
-- não auto-expõe tabelas novas). Nunca usar `grant all` para anon/
-- authenticated: all inclui TRUNCATE, que ignora RLS por completo.
--
-- "ativo = false" NÃO é filtrado por RLS: é um flag editorial, não uma
-- restrição legal — a decisão de esconder inativos é da camada de app.
-- "restrita = true" É filtrado por RLS: é a regra legal 5 do CLAUDE.md.
-- ============================================================================

alter table gestora enable row level security;
alter table gestor enable row level security;
alter table vinculo enable row level security;
alter table fundo enable row level security;
alter table carta enable row level security;
alter table link_externo enable row level security;
alter table follow enable row level security;
alter table correcao enable row level security;
alter table envio_log enable row level security;

create policy gestora_select_publico on gestora
  for select to anon, authenticated using (true);

create policy gestor_select_publico on gestor
  for select to anon, authenticated using (true);

create policy vinculo_select_publico on vinculo
  for select to anon, authenticated using (true);

create policy fundo_select_publico on fundo
  for select to anon, authenticated using (true);

-- Regra inviolável 5: carta restrita nunca é pública, nem o link.
create policy carta_select_nao_restrita on carta
  for select to anon, authenticated using (restrita = false);

create policy link_externo_select_publico on link_externo
  for select to anon, authenticated using (true);

-- follow: dono da linha, só authenticated (sem acesso anônimo).
-- (select auth.uid()) em vez de auth.uid() solto: permite ao planner
-- avaliar uma vez por query em vez de uma vez por linha.
create policy follow_select_dono on follow
  for select to authenticated using ((select auth.uid()) = user_id);

create policy follow_insert_dono on follow
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy follow_delete_dono on follow
  for delete to authenticated using ((select auth.uid()) = user_id);

-- correcao: insert público. O WITH CHECK abaixo é a defesa real contra
-- forjar status/criada_em — NÃO confiar em grant por coluna pra isso (ver
-- bloco de GRANTs mais abaixo: o projeto Supabase hospedado já vem com
-- `grant all` pré-configurado pra anon/authenticated em toda tabela nova,
-- então uma restrição só por coluna de GRANT não tem efeito nenhum ali —
-- checado ao vivo depois do deploy: sem este WITH CHECK, dava pra forjar
-- status='aplicado' direto pela REST API, pulando a triagem do admin).
create policy correcao_insert_publico on correcao
  for insert to anon, authenticated
  with check (
    status = 'novo'
    and criada_em between now() - interval '1 minute' and now() + interval '1 minute'
  );
-- Sem policy de select/update/delete pública: só service_role (triagem no
-- admin) enxerga as correções recebidas.
--
-- Nota para quem implementar a Server Action do formulário: sem policy de
-- select, um `.insert().select()` falha achando que foi o WITH CHECK — use
-- insert sem select (Prefer: return=minimal).

-- envio_log: sem nenhuma policy pública — tabela 100% interna.

-- ----------------------------------------------------------------------------
-- GRANTs
--
-- O projeto Supabase hospedado já cria toda tabela nova com
-- `grant all on <tabela> to anon, authenticated, service_role` por padrão
-- (confirmado ao vivo via information_schema.role_table_grants — inclui
-- até TRUNCATE, que ignora RLS por completo). Isso é diferente de um
-- Postgres limpo, onde um role novo não tem privilégio nenhum. Por isso
-- revogamos tudo primeiro e reconstruímos explicitamente — sem o revoke,
-- os grants abaixo só se SOMAM ao `all` que já existe e não restringem
-- nada.
-- ----------------------------------------------------------------------------

revoke all on all tables in schema public from anon, authenticated;

grant usage on schema public to anon, authenticated, service_role;

grant select on
  gestora, gestor, vinculo, fundo, carta, link_externo, carta_publica
  to anon, authenticated;

grant select, insert, delete on follow to authenticated;

-- Camada extra além do WITH CHECK acima: mesmo que alguém tire o WITH
-- CHECK no futuro por engano, sem privilégio de coluna pra status/
-- criada_em/id o insert explícito desses campos já falha antes de chegar
-- na policy.
grant insert (entidade_tipo, entidade_id, tipo, descricao, fonte_url, email)
  on correcao to anon, authenticated;

-- service_role bypassa RLS mas os grants amplos que o Supabase já aplica
-- por padrão cobrem esse role — nada a fazer aqui. envio_log fica sem
-- nenhum grant pra anon/authenticated (revoke acima já cuidou disso).
