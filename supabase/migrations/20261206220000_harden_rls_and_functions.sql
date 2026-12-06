-- Hardening de segurança — carteira-crm
--
-- 1) clients, activity_log, send_log, client_status, config,
--    daily_progress e daily_tasks tinham policy "allow_all_*" com
--    qual = true para a role `public`, e a role `anon` tinha GRANT de
--    SELECT/INSERT/UPDATE/DELETE na tabela. Combinação = qualquer
--    visitante sem login, usando apenas a publishable key (que fica no
--    bundle do site, pública por natureza), podia ler e escrever
--    livremente em dados reais de clientes (nome, telefone, e-mail,
--    mensagem, objetivo) e nos logs de contato.
--    Fix: troca o qual/with_check para exigir sessão autenticada,
--    mesmo padrão já usado em followups/prospex_leads neste banco.
drop policy if exists "allow_all_clients" on public.clients;
create policy "authenticated read/write clients" on public.clients
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all_activity_log" on public.activity_log;
create policy "authenticated read/write activity_log" on public.activity_log
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all" on public.send_log;
create policy "authenticated read/write send_log" on public.send_log
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all" on public.client_status;
create policy "authenticated read/write client_status" on public.client_status
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all_config" on public.config;
create policy "authenticated read/write config" on public.config
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all_daily_progress" on public.daily_progress;
create policy "authenticated read/write daily_progress" on public.daily_progress
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "allow_all_daily_tasks" on public.daily_tasks;
create policy "authenticated read/write daily_tasks" on public.daily_tasks
  for all to public
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 2) Funções sem search_path fixo são vulneráveis a um ataque de
--    "search_path hijacking": quem puder criar objetos num schema que
--    vem antes de `public` no search_path da sessão pode sobrepor uma
--    tabela/função que a function chama, e código SECURITY DEFINER
--    passaria a rodar com privilégios elevados sobre o objeto forjado.
alter function public.update_linkedin_prospect_timestamp() set search_path = 'pg_catalog', 'public';
alter function public.sync_sent_flags() set search_path = 'pg_catalog', 'public';
alter function public.prospex_set_updated_at() set search_path = 'pg_catalog', 'public';
alter function public.auto_log_client_activity() set search_path = 'pg_catalog', 'public';

-- 3) auto_log_client_activity (trigger) e initialize_daily_tasks
--    (utilitário administrativo) são SECURITY DEFINER e estavam com
--    EXECUTE liberado para `authenticated` — ou seja, qualquer usuário
--    logado (não só o admin) podia chamá-las via
--    /rest/v1/rpc/<nome> e, como SECURITY DEFINER ignora a RLS do
--    chamador, inserir/forjar linhas em activity_log, send_log e
--    daily_progress. Nenhuma das duas é chamada pelo app (grep no
--    repo não encontra uso) — revoke não quebra o front-end; trigger
--    continua funcionando normalmente, pois não depende de EXECUTE.
revoke execute on function public.auto_log_client_activity() from authenticated;
revoke execute on function public.initialize_daily_tasks(date) from authenticated;
