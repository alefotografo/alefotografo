-- trafficos_monitorados estava com RLS desativado: qualquer pessoa com a anon
-- key podia ler ou alterar todas as linhas, de qualquer usuário. A policy
-- "owner_monitorados" (auth.uid() = user_id) já existia, igual às tabelas
-- irmãs trafficos_sinais e trafficos_contacts, mas nunca foi aplicada por
-- falta de ENABLE ROW LEVEL SECURITY na tabela.
ALTER TABLE "public"."trafficos_monitorados" ENABLE ROW LEVEL SECURITY;
