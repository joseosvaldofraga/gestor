-- Adiciona país à gestora. Até aqui o produto era implicitamente
-- Brasil-only (cnpj, CVM/ANBIMA como fonte padrão) — este campo permite
-- cadastrar gestoras de outros países sem quebrar essas convenções: cnpj
-- continua nulo para gestora estrangeira, fonte_url passa a apontar para
-- site oficial/regulador local em vez de CVM/ANBIMA.
alter table gestora add column pais text not null default 'Brasil';

create index gestora_pais_idx on gestora (pais);
