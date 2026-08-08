import { BotaoSalvar, ErroForm, Field, Input, Select } from "@/components/admin/field";
import type { Fundo } from "@/lib/queries";

type Opcao = { id: string; nome: string };

export function FundoForm({
  action,
  fundo,
  gestoras,
  erro,
}: {
  action: (formData: FormData) => void;
  fundo?: Fundo;
  gestoras: Opcao[];
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Gestora" name="gestora_id">
        <Select name="gestora_id" required defaultValue={fundo?.gestora_id ?? ""}>
          <option value="" disabled>selecione</option>
          {gestoras.map((g) => (
            <option key={g.id} value={g.id}>{g.nome}</option>
          ))}
        </Select>
      </Field>
      <Field label="Nome" name="nome">
        <Input name="nome" required defaultValue={fundo?.nome} />
      </Field>
      <Field label="Tipo (ex: ações, multimercado)" name="tipo">
        <Input name="tipo" defaultValue={fundo?.tipo ?? ""} />
      </Field>
      <Field label="Público-alvo (ex: geral, qualificado)" name="publico_alvo">
        <Input name="publico_alvo" defaultValue={fundo?.publico_alvo ?? ""} />
      </Field>
      <Field label="Fonte (obrigatório)" name="fonte_url">
        <Input name="fonte_url" type="url" required defaultValue={fundo?.fonte_url ?? ""} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="ativo" defaultChecked={fundo?.ativo ?? true} />
        Ativo (aparece no site)
      </label>
      <BotaoSalvar />
    </form>
  );
}
