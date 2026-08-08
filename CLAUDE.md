# CLAUDE.md — Rastro (nome provisório)

Biblioteca curada de gestores de investimentos. **O gestor é a entidade central**, não a carta.
Tese do produto: *"você compra a cota, você compra o gestor"*.

O produto entrega **fatos e ponteiros**, nunca conteúdo de terceiros.

---

## ⛔ Regras invioláveis

Estas regras existem por razões jurídicas. **Nunca as flexibilize, mesmo que pareça melhorar o produto. Se uma tarefa exigir violar qualquer uma delas, pare e pergunte.**

1. **Nunca armazenar, hospedar ou servir o PDF de uma carta.** Só a URL de origem.
2. **Nunca armazenar o texto de uma carta** — nem parcial, nem em cache, nem para busca. (Isso muda na Fase 3, não agora.)
3. **Nunca gerar resumo, parafraseio, tradução ou análise de conteúdo de carta.**
4. **Nunca exibir rentabilidade, cotação ou performance de fundo.**
5. **Nunca publicar carta com `restrita = true`** (material de fundo restrito a investidor qualificado). Nem o link.
6. **Nunca emitir juízo de valor sobre gestor, fundo ou ativo.** Sem notas, rankings de qualidade, scores ou sentimento. Só fatos contáveis e verificáveis.
7. **Nunca publicar foto de gestor.** Usar iniciais ou avatar gerado.
8. **Todo fato sobre pessoa precisa de `fonte_url`.** Sem fonte, não publica.
9. **Disclaimer obrigatório em todas as páginas**: conteúdo informativo, não é recomendação de investimento.
10. **Todo link externo**: `target="_blank" rel="noopener noreferrer"`.

---

## Stack

- **Next.js (App Router) + TypeScript** — deploy na Vercel
- **Supabase** — Postgres, Auth, Row Level Security, Storage (não usado para PDFs)
- **Tailwind CSS**
- **Resend** (ou equivalente) para e-mail transacional e alertas
- **Cloudflare Turnstile** no formulário público de correção

Sem scraping nesta fase. Todo cadastro é manual, feito pelo admin.

---

## Modelo de dados

```sql
gestora        (id, slug, nome, cnpj, site_url, cartas_url, descricao, ativo)
gestor         (id, slug, nome, x_handle, linkedin_url, substack_url, ativo)
vinculo        (id, gestor_id, gestora_id, cargo, data_inicio, data_fim, fonte_url)
fundo          (id, gestora_id, nome, tipo, publico_alvo, ativo)
carta          (id, gestora_id, fundo_id?, titulo, data_referencia,
                url_original, tipo, restrita, verificada_em)
link_externo   (id, gestor_id, tipo, titulo, url, data, fonte_url)
follow         (id, user_id, gestor_id?, gestora_id?)
correcao       (id, entidade_tipo, entidade_id, tipo, descricao,
                fonte_url, email?, status, criada_em)
envio_log      (id, user_id, carta_id, enviado_em)
```

Notas:
- `vinculo` com datas é o que permite reconstruir a trajetória do gestor e detectar mudança de casa. **É a tabela mais valiosa do sistema.**
- `link_externo.tipo`: `podcast`, `entrevista`, `perfil`, `evento`.
- `carta.tipo`: `mensal`, `trimestral`, `anual`, `especial`.
- `correcao.tipo`: `dado_errado`, `link_quebrado`, `perfil_errado`, `remocao`.
- `correcao.status`: `novo`, `analisando`, `aplicado`, `rejeitado`.

**RLS**: tudo público é somente leitura para anônimos. Escrita só via service role (admin) — exceto `correcao` (insert público, com rate limit) e `follow` (dono da linha).

---

## Escopo da Fase 1

### Páginas públicas
- `/` — busca e gestoras em destaque
- `/gestor/[slug]` — trajetória (linha do tempo de vínculos), fundos, perfis sociais, entrevistas, índice de cartas com link
- `/gestora/[slug]` — sobre, gestores vinculados, fundos, índice de cartas
- `/cartas` — índice cronológico global, com filtro por gestora, gestor, ano e tipo
- `/conta` — gestores e gestoras que o usuário segue

### Busca
Postgres full-text com `portuguese` + `unaccent`. Busca sobre **nome de gestor, gestora e fundo, e título da carta**. Nunca sobre conteúdo.

### E-mail
- **Alerta**: sai carta nova de quem o usuário segue
- **Semanal**: consolidado das cartas novas
- Ambos contêm apenas gestor, gestora, data, título e link. **Nunca trecho de conteúdo.**

### Correção
Botão contextual em toda página de entidade, com a entidade pré-preenchida. Submissão → notificação por e-mail e Telegram para o admin. Painel admin para triagem.

---

## Fora de escopo (não implemente)

- Scraping automático → Fase 2
- Extração ou indexação de texto de carta → Fase 3
- Busca por assunto ou por ticker → Fase 3
- Resumo por IA → não previsto
- Gráficos de performance, comparadores de fundo, simuladores → nunca
- Comentários de usuários

Se eu pedir algo dessa lista, **me lembre da fase antes de implementar.**

---

## Convenções

- Português brasileiro na interface e nos comentários; código em inglês.
- Server Components por padrão; Client Component só quando houver interação.
- Slugs sem acento, minúsculos, com hífen.
- Datas sempre com timezone `America/Sao_Paulo`.
- Nada de dado sensível ou pessoal além do estritamente profissional e público.
- Toda query ao Supabase tipada a partir do schema gerado.

---

## Ao adicionar dados

Todo cadastro precisa de `fonte_url` apontando para fonte pública: registro da CVM, ANBIMA, site oficial da gestora ou material institucional. Se o dado não tem fonte pública verificável, ele não entra.

Quando houver dúvida se uma carta é de fundo restrito, marque `restrita = true` por padrão.
