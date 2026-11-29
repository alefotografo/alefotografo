-- Prospex Black Week: rastreamento de contatos e follow-up de campanha

create type prospex_status as enum (
  'pendente',
  'email_enviado',
  'whatsapp_enviado',
  'ambos_enviados',
  'email_aberto',
  'respondido',
  'agendado',
  'convertido',
  'sem_interesse'
);

create table if not exists prospex_blackweek (
  id            uuid primary key default gen_random_uuid(),

  -- Dados do contato (vindos do Excel)
  nome          text not null,
  email         text,
  telefone      text,

  -- Rastreamento de envio
  email_enviado_at    timestamptz,
  whatsapp_enviado_at timestamptz,

  -- Rastreamento de engajamento
  email_aberto_at     timestamptz,
  email_aberturas     integer default 0,   -- contador de aberturas (re-aberturas)
  whatsapp_respondido_at timestamptz,

  -- Pipeline
  status        prospex_status default 'pendente',
  notas         text,

  -- Reenvio automático
  followup_email_enviado_at    timestamptz,
  followup_whatsapp_enviado_at timestamptz,

  -- Metadados
  campanha      text default 'black-week-2026',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- Índices para buscas frequentes no dashboard
create index prospex_bw_status_idx   on prospex_blackweek(status);
create index prospex_bw_email_idx    on prospex_blackweek(email);
create index prospex_bw_telefone_idx on prospex_blackweek(telefone);

-- Atualiza updated_at automaticamente
create or replace function prospex_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger prospex_bw_updated_at
  before update on prospex_blackweek
  for each row execute function prospex_set_updated_at();

-- RLS: apenas usuários autenticados com role admin podem ver
alter table prospex_blackweek enable row level security;

create policy "admin pode tudo em prospex_blackweek"
  on prospex_blackweek
  for all
  to authenticated
  using (
    exists (
      select 1 from user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  );

-- Permite INSERT via service role (scripts de envio)
create policy "service role insere e atualiza"
  on prospex_blackweek
  for all
  to service_role
  using (true)
  with check (true);
