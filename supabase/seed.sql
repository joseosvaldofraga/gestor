-- ============================================================================
-- Dados fictícios para desenvolvimento local. NADA aqui representa gestores,
-- gestoras ou fundos reais — só para validar schema, RLS e as páginas que
-- serão construídas nas próximas fatias. Nunca rodar em produção.
-- ============================================================================

insert into gestora (id, slug, nome, cnpj, site_url, cartas_url, descricao, fonte_url, ativo)
values
  ('00000000-0000-0000-0000-000000000001', 'gestora-exemplo',
   'Gestora Exemplo Ltda.', '00000000000100',
   'https://example.com', 'https://example.com/cartas',
   'Gestora fictícia usada só para teste local do schema.',
   'https://example.com/sobre', true);

insert into gestor (id, slug, nome, x_handle, linkedin_url, substack_url, fonte_url, ativo)
values
  ('00000000-0000-0000-0000-000000000101', 'gestor-exemplo',
   'Gestor Exemplo da Silva', 'gestorexemplo',
   'https://www.linkedin.com/in/example', 'https://example.substack.com',
   'https://example.com/sobre/equipe', true);

insert into vinculo (gestor_id, gestora_id, cargo, data_inicio, data_fim, fonte_url)
values
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000001',
   'Sócio-fundador e gestor', '2020-01-01', null, 'https://example.com/sobre');

insert into fundo (id, gestora_id, nome, tipo, publico_alvo, fonte_url, ativo)
values
  ('00000000-0000-0000-0000-000000000201', '00000000-0000-0000-0000-000000000001',
   'Fundo Exemplo Ações FIA', 'ações', 'geral',
   'https://example.com/fundos/exemplo-acoes', true);

-- Uma carta pública (restrita = false) e uma restrita (nunca deve aparecer
-- em nenhuma query anon/authenticated — é o caso de teste da regra 5).
insert into carta (gestora_id, fundo_id, titulo, data_referencia, url_original, tipo, restrita, verificada_em)
values
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000201',
   'Carta Trimestral 1T2026', '2026-03-31', 'https://example.com/cartas/1t2026.pdf',
   'trimestral', false, now()),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000201',
   'Carta Mensal Restrita — Julho 2026', '2026-07-31', 'https://example.com/cartas/restrita-jul2026.pdf',
   'mensal', true, now());

insert into link_externo (gestor_id, tipo, titulo, url, data, fonte_url)
values
  ('00000000-0000-0000-0000-000000000101', 'podcast', 'Entrevista no Podcast Exemplo',
   'https://example.com/podcast/ep1', '2026-02-10', 'https://example.com/podcast/ep1');
