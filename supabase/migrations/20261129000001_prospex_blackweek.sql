-- Prospex Black Week: rastreamento de contatos e follow-up de campanha

DO $$ BEGIN
  CREATE TYPE prospex_status AS ENUM (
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
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS prospex_blackweek (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome          text NOT NULL,
  email         text,
  telefone      text,
  email_enviado_at         timestamptz,
  whatsapp_enviado_at      timestamptz,
  email_aberto_at          timestamptz,
  email_aberturas          integer DEFAULT 0,
  whatsapp_respondido_at   timestamptz,
  status        prospex_status DEFAULT 'pendente',
  notas         text,
  followup_email_enviado_at    timestamptz,
  followup_whatsapp_enviado_at timestamptz,
  campanha      text DEFAULT 'black-week-2026',
  created_at    timestamptz DEFAULT now(),
  updated_at    timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS prospex_bw_status_idx   ON prospex_blackweek(status);
CREATE INDEX IF NOT EXISTS prospex_bw_email_idx    ON prospex_blackweek(email);
CREATE INDEX IF NOT EXISTS prospex_bw_telefone_idx ON prospex_blackweek(telefone);

CREATE OR REPLACE FUNCTION prospex_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'prospex_bw_updated_at') THEN
    CREATE TRIGGER prospex_bw_updated_at
      BEFORE UPDATE ON prospex_blackweek
      FOR EACH ROW EXECUTE FUNCTION prospex_set_updated_at();
  END IF;
END $$;

ALTER TABLE prospex_blackweek ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'prospex_blackweek'
    AND policyname = 'autenticado pode tudo em prospex_blackweek'
  ) THEN
    EXECUTE 'CREATE POLICY "autenticado pode tudo em prospex_blackweek"
      ON prospex_blackweek FOR ALL TO authenticated
      USING (true) WITH CHECK (true)';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'prospex_blackweek'
    AND policyname = 'service role insere e atualiza'
  ) THEN
    EXECUTE 'CREATE POLICY "service role insere e atualiza"
      ON prospex_blackweek FOR ALL TO service_role
      USING (true) WITH CHECK (true)';
  END IF;
END $$;
