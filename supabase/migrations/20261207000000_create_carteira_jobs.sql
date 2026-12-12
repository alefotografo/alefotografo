-- Carteira de jobs: ficha de cada trabalho orçado/executado, para cruzar
-- com os contatos de clients e com o histórico de e-mail comercial.
create table public.carteira_jobs (
  id uuid primary key default gen_random_uuid(),
  ano integer not null,
  data date not null default current_date,
  tipo_servico text not null,
  cliente text not null,
  contato text,
  email text,
  telefone text,
  trabalho text,
  valor numeric(12, 2),
  nota_fiscal text,
  status text not null default 'pendente'
    check (status in ('orcado', 'confirmado', 'executado', 'faturado', 'cancelado', 'pendente')),
  data_job date,
  origem text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.carteira_jobs is
  'Ficha de jobs orçados/executados: cliente, serviço, valor, NF e status.';
comment on column public.carteira_jobs.trabalho is
  'Descrição do trabalho executado ou orçado.';
comment on column public.carteira_jobs.data_job is
  'Data do evento/execução do job (pode diferir de `data`, a data do registro).';
comment on column public.carteira_jobs.origem is
  'De onde o registro veio: email_comercial, email_atendimento, manual, etc.';

create index carteira_jobs_email_idx on public.carteira_jobs (lower(email));
create index carteira_jobs_ano_idx on public.carteira_jobs (ano);

create trigger carteira_jobs_set_updated_at
  before update on public.carteira_jobs
  for each row execute function public.prospex_set_updated_at();

alter table public.carteira_jobs enable row level security;

create policy "authenticated read/write carteira_jobs" on public.carteira_jobs
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
