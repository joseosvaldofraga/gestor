# Rastro

Biblioteca curada de gestores de investimento. Ver `CLAUDE.md` para a
especificação completa do produto e as regras invioláveis.

Stack: Next.js 16 (App Router, TypeScript, Turbopack) + Tailwind CSS 4 +
Supabase (Postgres, Auth, RLS).

## Setup local

```bash
npm install
```

### 1. Variáveis de ambiente

Copie `.env.local.example` para `.env.local` e preencha com as chaves do
projeto Supabase (Project Settings → API, no dashboard):

- `NEXT_PUBLIC_SUPABASE_URL` — URL do projeto.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — "Publishable key" (segura para o client).
- `SUPABASE_SERVICE_ROLE_KEY` — "Secret key". Ignora RLS por completo — nunca
  commitar, nunca expor no client, nunca prefixar com `NEXT_PUBLIC_`.

### 2. Aplicar a migration

O schema fica em `supabase/migrations/`. Para aplicar no projeto Supabase:

1. Abra o [SQL Editor](https://supabase.com/dashboard/project/_/sql/new) do
   projeto no dashboard.
2. Cole o conteúdo de `supabase/migrations/20260808111450_init.sql` e rode.
3. (Opcional, dados fictícios para testar localmente) cole e rode também
   `supabase/seed.sql`.

Depois de aplicar, gere os tipos TypeScript do schema:

```bash
npx supabase gen types typescript --project-id lsomuuumqcydbdigkcxt --schema public > lib/supabase/types.ts
```

(Requer `npx supabase login` uma vez, ou passe `--db-url` com a connection
string do projeto.)

### 3. Rodar

```bash
npm run dev
```

Abra http://localhost:3000 — a home mostra se a conexão com o Supabase está
ok (ou se a migration ainda não foi aplicada).

## Convenções do projeto

Ver `CLAUDE.md`. Resumo rápido:

- Nunca armazenar PDF ou texto de carta — só a URL de origem.
- `carta.restrita = true` nunca pode ser pública (aplicado via RLS).
- Todo fato sobre pessoa/gestora precisa de `fonte_url` verificável.
- Escrita no banco só via `service_role` (rotinas admin), exceto `correcao`
  (insert público) e `follow` (dono da linha).
