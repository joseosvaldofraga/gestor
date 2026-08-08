import { BotaoSalvar, ErroForm, Field, Input, Select } from "@/components/admin/field";
import type { Tables } from "@/lib/supabase/types";

type Vinculo = Tables<"vinculo">;
type Opcao = { id: string; nome: string };

export function VinculoForm({
  action,
  vinculo,
  gestores,
  gestoras,
  erro,
}: {
  action: (formData: FormData) => void;
  vinculo?: Vinculo;
  gestores: Opcao[];
  gestoras: Opcao[];
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Gestor" name="gestor_id">
        <Select name="gestor_id" required defaultValue={vinculo?.gestor_id ?? ""}>
          <option value="" disabled>selecione</option>
          {gestores.map((g) => (
            <option key={g.id} value={g.id}>{g.nome}</option>
          ))}
        </Select>
      </Field>
      <Field label="Gestora" name="gestora_id">
        <Select name="gestora_id" required defaultValue={vinculo?.gestora_id ?? ""}>
          <option value="" disabled>selecione</option>
          {gestoras.map((g) => (
            <option key={g.id} value={g.id}>{g.nome}</option>
          ))}
        </Select>
      </Field>
      <Field label="Cargo" name="cargo">
        <Input name="cargo" required defaultValue={vinculo?.cargo} />
      </Field>
      <Field label="Início" name="data_inicio">
        <Input name="data_inicio" type="date" required defaultValue={vinculo?.data_inicio} />
      </Field>
      <Field label="Fim (em branco = vínculo atual)" name="data_fim">
        <Input name="data_fim" type="date" defaultValue={vinculo?.data_fim ?? ""} />
      </Field>
      <Field label="Fonte (obrigatório)" name="fonte_url">
        <Input name="fonte_url" type="url" required defaultValue={vinculo?.fonte_url ?? ""} />
      </Field>
      <BotaoSalvar />
    </form>
  );
}
