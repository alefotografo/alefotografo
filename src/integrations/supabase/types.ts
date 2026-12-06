export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      admin_emails: {
        Row: {
          created_at: string;
          email: string;
        };
        Insert: {
          created_at?: string;
          email: string;
        };
        Update: {
          created_at?: string;
          email?: string;
        };
        Relationships: [];
      };
      conversion_events: {
        Row: {
          created_at: string;
          event_type: string;
          id: string;
          path: string;
          referrer: string | null;
          session_id: string | null;
        };
        Insert: {
          created_at?: string;
          event_type: string;
          id?: string;
          path: string;
          referrer?: string | null;
          session_id?: string | null;
        };
        Update: {
          created_at?: string;
          event_type?: string;
          id?: string;
          path?: string;
          referrer?: string | null;
          session_id?: string | null;
        };
        Relationships: [];
      };
      cron_tokens: {
        Row: {
          created_at: string;
          name: string;
          token: string;
        };
        Insert: {
          created_at?: string;
          name: string;
          token: string;
        };
        Update: {
          created_at?: string;
          name?: string;
          token?: string;
        };
        Relationships: [];
      };
      indexing_snapshots: {
        Row: {
          canonical_google: string | null;
          canonical_user: string | null;
          checked_at: string;
          coverage_state: string | null;
          error: string | null;
          id: string;
          indexing_state: string | null;
          last_crawl: string | null;
          robots_state: string | null;
          site_url: string | null;
          url: string;
          verdict: string | null;
        };
        Insert: {
          canonical_google?: string | null;
          canonical_user?: string | null;
          checked_at?: string;
          coverage_state?: string | null;
          error?: string | null;
          id?: string;
          indexing_state?: string | null;
          last_crawl?: string | null;
          robots_state?: string | null;
          site_url?: string | null;
          url: string;
          verdict?: string | null;
        };
        Update: {
          canonical_google?: string | null;
          canonical_user?: string | null;
          checked_at?: string;
          coverage_state?: string | null;
          error?: string | null;
          id?: string;
          indexing_state?: string | null;
          last_crawl?: string | null;
          robots_state?: string | null;
          site_url?: string | null;
          url?: string;
          verdict?: string | null;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
      carteira_jobs: {
        Row: {
          ano: number;
          cliente: string;
          contato: string | null;
          created_at: string;
          data: string;
          data_job: string | null;
          email: string | null;
          id: string;
          nota_fiscal: string | null;
          origem: string | null;
          status: string;
          telefone: string | null;
          tipo_servico: string;
          trabalho: string | null;
          updated_at: string;
          valor: number | null;
        };
        Insert: {
          ano: number;
          cliente: string;
          contato?: string | null;
          created_at?: string;
          data?: string;
          data_job?: string | null;
          email?: string | null;
          id?: string;
          nota_fiscal?: string | null;
          origem?: string | null;
          status?: string;
          telefone?: string | null;
          tipo_servico: string;
          trabalho?: string | null;
          updated_at?: string;
          valor?: number | null;
        };
        Update: {
          ano?: number;
          cliente?: string;
          contato?: string | null;
          created_at?: string;
          data?: string;
          data_job?: string | null;
          email?: string | null;
          id?: string;
          nota_fiscal?: string | null;
          origem?: string | null;
          status?: string;
          telefone?: string | null;
          tipo_servico?: string;
          trabalho?: string | null;
          updated_at?: string;
          valor?: number | null;
        };
        Relationships: [];
      };
      prospex_blackweek: {
        Row: {
          campanha: string | null;
          created_at: string | null;
          email: string | null;
          email_aberto_at: string | null;
          email_aberturas: number | null;
          email_enviado_at: string | null;
          followup_email_enviado_at: string | null;
          followup_whatsapp_enviado_at: string | null;
          id: string;
          nome: string;
          notas: string | null;
          status: Database["public"]["Enums"]["prospex_status"] | null;
          telefone: string | null;
          updated_at: string | null;
          whatsapp_enviado_at: string | null;
          whatsapp_respondido_at: string | null;
        };
        Insert: {
          campanha?: string | null;
          created_at?: string | null;
          email?: string | null;
          email_aberto_at?: string | null;
          email_aberturas?: number | null;
          email_enviado_at?: string | null;
          followup_email_enviado_at?: string | null;
          followup_whatsapp_enviado_at?: string | null;
          id?: string;
          nome: string;
          notas?: string | null;
          status?: Database["public"]["Enums"]["prospex_status"] | null;
          telefone?: string | null;
          updated_at?: string | null;
          whatsapp_enviado_at?: string | null;
          whatsapp_respondido_at?: string | null;
        };
        Update: {
          campanha?: string | null;
          created_at?: string | null;
          email?: string | null;
          email_aberto_at?: string | null;
          email_aberturas?: number | null;
          email_enviado_at?: string | null;
          followup_email_enviado_at?: string | null;
          followup_whatsapp_enviado_at?: string | null;
          id?: string;
          nome?: string;
          notas?: string | null;
          status?: Database["public"]["Enums"]["prospex_status"] | null;
          telefone?: string | null;
          updated_at?: string | null;
          whatsapp_enviado_at?: string | null;
          whatsapp_respondido_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      is_admin: { Args: never; Returns: boolean };
    };
    Enums: {
      app_role: "admin" | "user";
      prospex_status:
        | "pendente"
        | "email_enviado"
        | "whatsapp_enviado"
        | "ambos_enviados"
        | "email_aberto"
        | "respondido"
        | "agendado"
        | "convertido"
        | "sem_interesse";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      prospex_status: [
        "pendente",
        "email_enviado",
        "whatsapp_enviado",
        "ambos_enviados",
        "email_aberto",
        "respondido",
        "agendado",
        "convertido",
        "sem_interesse",
      ],
    },
  },
} as const;
