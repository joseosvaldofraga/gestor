export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      carta: {
        Row: {
          busca: unknown
          criado_em: string
          data_referencia: string
          fundo_id: string | null
          gestora_id: string
          id: string
          restrita: boolean
          tipo: Database["public"]["Enums"]["carta_tipo"]
          titulo: string
          url_original: string
          verificada_em: string | null
        }
        Insert: {
          busca?: unknown
          criado_em?: string
          data_referencia: string
          fundo_id?: string | null
          gestora_id: string
          id?: string
          restrita?: boolean
          tipo: Database["public"]["Enums"]["carta_tipo"]
          titulo: string
          url_original: string
          verificada_em?: string | null
        }
        Update: {
          busca?: unknown
          criado_em?: string
          data_referencia?: string
          fundo_id?: string | null
          gestora_id?: string
          id?: string
          restrita?: boolean
          tipo?: Database["public"]["Enums"]["carta_tipo"]
          titulo?: string
          url_original?: string
          verificada_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "carta_fundo_gestora_fk"
            columns: ["fundo_id", "gestora_id"]
            isOneToOne: false
            referencedRelation: "fundo"
            referencedColumns: ["id", "gestora_id"]
          },
          {
            foreignKeyName: "carta_gestora_id_fkey"
            columns: ["gestora_id"]
            isOneToOne: false
            referencedRelation: "gestora"
            referencedColumns: ["id"]
          },
        ]
      }
      correcao: {
        Row: {
          criada_em: string
          descricao: string
          email: string | null
          entidade_id: string
          entidade_tipo: Database["public"]["Enums"]["correcao_entidade_tipo"]
          fonte_url: string
          id: string
          status: Database["public"]["Enums"]["correcao_status"]
          tipo: Database["public"]["Enums"]["correcao_tipo"]
        }
        Insert: {
          criada_em?: string
          descricao: string
          email?: string | null
          entidade_id: string
          entidade_tipo: Database["public"]["Enums"]["correcao_entidade_tipo"]
          fonte_url: string
          id?: string
          status?: Database["public"]["Enums"]["correcao_status"]
          tipo: Database["public"]["Enums"]["correcao_tipo"]
        }
        Update: {
          criada_em?: string
          descricao?: string
          email?: string | null
          entidade_id?: string
          entidade_tipo?: Database["public"]["Enums"]["correcao_entidade_tipo"]
          fonte_url?: string
          id?: string
          status?: Database["public"]["Enums"]["correcao_status"]
          tipo?: Database["public"]["Enums"]["correcao_tipo"]
        }
        Relationships: []
      }
      envio_log: {
        Row: {
          carta_id: string
          enviado_em: string
          id: string
          user_id: string
        }
        Insert: {
          carta_id: string
          enviado_em?: string
          id?: string
          user_id: string
        }
        Update: {
          carta_id?: string
          enviado_em?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "envio_log_carta_id_fkey"
            columns: ["carta_id"]
            isOneToOne: false
            referencedRelation: "carta"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "envio_log_carta_id_fkey"
            columns: ["carta_id"]
            isOneToOne: false
            referencedRelation: "carta_publica"
            referencedColumns: ["id"]
          },
        ]
      }
      follow: {
        Row: {
          criado_em: string
          gestor_id: string | null
          gestora_id: string | null
          id: string
          user_id: string
        }
        Insert: {
          criado_em?: string
          gestor_id?: string | null
          gestora_id?: string | null
          id?: string
          user_id: string
        }
        Update: {
          criado_em?: string
          gestor_id?: string | null
          gestora_id?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follow_gestor_id_fkey"
            columns: ["gestor_id"]
            isOneToOne: false
            referencedRelation: "gestor"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_gestora_id_fkey"
            columns: ["gestora_id"]
            isOneToOne: false
            referencedRelation: "gestora"
            referencedColumns: ["id"]
          },
        ]
      }
      fundo: {
        Row: {
          ativo: boolean
          busca: unknown
          criado_em: string
          fonte_url: string
          gestora_id: string
          id: string
          nome: string
          publico_alvo: string | null
          tipo: string | null
        }
        Insert: {
          ativo?: boolean
          busca?: unknown
          criado_em?: string
          fonte_url: string
          gestora_id: string
          id?: string
          nome: string
          publico_alvo?: string | null
          tipo?: string | null
        }
        Update: {
          ativo?: boolean
          busca?: unknown
          criado_em?: string
          fonte_url?: string
          gestora_id?: string
          id?: string
          nome?: string
          publico_alvo?: string | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fundo_gestora_id_fkey"
            columns: ["gestora_id"]
            isOneToOne: false
            referencedRelation: "gestora"
            referencedColumns: ["id"]
          },
        ]
      }
      gestor: {
        Row: {
          ativo: boolean
          busca: unknown
          criado_em: string
          fonte_url: string
          id: string
          linkedin_url: string | null
          nome: string
          slug: string
          substack_url: string | null
          x_handle: string | null
        }
        Insert: {
          ativo?: boolean
          busca?: unknown
          criado_em?: string
          fonte_url: string
          id?: string
          linkedin_url?: string | null
          nome: string
          slug: string
          substack_url?: string | null
          x_handle?: string | null
        }
        Update: {
          ativo?: boolean
          busca?: unknown
          criado_em?: string
          fonte_url?: string
          id?: string
          linkedin_url?: string | null
          nome?: string
          slug?: string
          substack_url?: string | null
          x_handle?: string | null
        }
        Relationships: []
      }
      gestora: {
        Row: {
          ativo: boolean
          busca: unknown
          cartas_url: string | null
          cnpj: string | null
          criado_em: string
          descricao: string | null
          fonte_url: string
          id: string
          nome: string
          pais: string
          site_url: string | null
          slug: string
        }
        Insert: {
          ativo?: boolean
          busca?: unknown
          cartas_url?: string | null
          cnpj?: string | null
          criado_em?: string
          descricao?: string | null
          fonte_url: string
          id?: string
          nome: string
          pais?: string
          site_url?: string | null
          slug: string
        }
        Update: {
          ativo?: boolean
          busca?: unknown
          cartas_url?: string | null
          cnpj?: string | null
          criado_em?: string
          descricao?: string | null
          fonte_url?: string
          id?: string
          nome?: string
          pais?: string
          site_url?: string | null
          slug?: string
        }
        Relationships: []
      }
      link_externo: {
        Row: {
          criado_em: string
          data: string | null
          fonte_url: string
          gestor_id: string
          id: string
          tipo: Database["public"]["Enums"]["link_externo_tipo"]
          titulo: string
          url: string
        }
        Insert: {
          criado_em?: string
          data?: string | null
          fonte_url: string
          gestor_id: string
          id?: string
          tipo: Database["public"]["Enums"]["link_externo_tipo"]
          titulo: string
          url: string
        }
        Update: {
          criado_em?: string
          data?: string | null
          fonte_url?: string
          gestor_id?: string
          id?: string
          tipo?: Database["public"]["Enums"]["link_externo_tipo"]
          titulo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "link_externo_gestor_id_fkey"
            columns: ["gestor_id"]
            isOneToOne: false
            referencedRelation: "gestor"
            referencedColumns: ["id"]
          },
        ]
      }
      vinculo: {
        Row: {
          cargo: string
          criado_em: string
          data_fim: string | null
          data_inicio: string
          fonte_url: string
          gestor_id: string
          gestora_id: string
          id: string
        }
        Insert: {
          cargo: string
          criado_em?: string
          data_fim?: string | null
          data_inicio: string
          fonte_url: string
          gestor_id: string
          gestora_id: string
          id?: string
        }
        Update: {
          cargo?: string
          criado_em?: string
          data_fim?: string | null
          data_inicio?: string
          fonte_url?: string
          gestor_id?: string
          gestora_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vinculo_gestor_id_fkey"
            columns: ["gestor_id"]
            isOneToOne: false
            referencedRelation: "gestor"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vinculo_gestora_id_fkey"
            columns: ["gestora_id"]
            isOneToOne: false
            referencedRelation: "gestora"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      carta_publica: {
        Row: {
          criado_em: string | null
          data_referencia: string | null
          fundo_id: string | null
          gestora_id: string | null
          id: string | null
          tipo: Database["public"]["Enums"]["carta_tipo"] | null
          titulo: string | null
          url_original: string | null
          verificada_em: string | null
        }
        Insert: {
          criado_em?: string | null
          data_referencia?: string | null
          fundo_id?: string | null
          gestora_id?: string | null
          id?: string | null
          tipo?: Database["public"]["Enums"]["carta_tipo"] | null
          titulo?: string | null
          url_original?: string | null
          verificada_em?: string | null
        }
        Update: {
          criado_em?: string | null
          data_referencia?: string | null
          fundo_id?: string | null
          gestora_id?: string | null
          id?: string | null
          tipo?: Database["public"]["Enums"]["carta_tipo"] | null
          titulo?: string | null
          url_original?: string | null
          verificada_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "carta_fundo_gestora_fk"
            columns: ["fundo_id", "gestora_id"]
            isOneToOne: false
            referencedRelation: "fundo"
            referencedColumns: ["id", "gestora_id"]
          },
          {
            foreignKeyName: "carta_gestora_id_fkey"
            columns: ["gestora_id"]
            isOneToOne: false
            referencedRelation: "gestora"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      is_public_url: { Args: { u: string }; Returns: boolean }
    }
    Enums: {
      carta_tipo: "mensal" | "trimestral" | "anual" | "especial"
      correcao_entidade_tipo:
        | "gestor"
        | "gestora"
        | "fundo"
        | "carta"
        | "link_externo"
      correcao_status: "novo" | "analisando" | "aplicado" | "rejeitado"
      correcao_tipo:
        | "dado_errado"
        | "link_quebrado"
        | "perfil_errado"
        | "remocao"
      link_externo_tipo: "podcast" | "entrevista" | "perfil" | "evento"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      carta_tipo: ["mensal", "trimestral", "anual", "especial"],
      correcao_entidade_tipo: [
        "gestor",
        "gestora",
        "fundo",
        "carta",
        "link_externo",
      ],
      correcao_status: ["novo", "analisando", "aplicado", "rejeitado"],
      correcao_tipo: [
        "dado_errado",
        "link_quebrado",
        "perfil_errado",
        "remocao",
      ],
      link_externo_tipo: ["podcast", "entrevista", "perfil", "evento"],
    },
  },
} as const
