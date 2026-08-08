import { BotaoSalvar, ErroForm, Field, Input, Select } from "@/components/admin/field";
import { ROTULO_LINK_TIPO } from "@/lib/format";
import type { LinkExterno } from "@/lib/queries";

type Opcao = { id: string; nome: string };

export function LinkForm({
  action,
  link,
  gestores,
  erro,
}: {
  action: (formData: FormData) => void;
  link?: LinkExterno;
  gestores: Opcao[];
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Gestor" name="gestor_id">
        <Select name="gestor_id" required defaultValue={link?.gestor_id ?? ""}>
          <option value="" disabled>selecione</option>
          {gestores.map((g) => (
            <option key={g.id} value={g.id}>{g.nome}</option>
          ))}
        </Select>
      </Field>
      <Field label="Tipo" name="tipo">
        <Select name="tipo" required defaultValue={link?.tipo ?? ""}>
          <option value="" disabled>selecione</option>
          {Object.entries(ROTULO_LINK_TIPO).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>{rotulo}</option>
          ))}
        </Select>
      </Field>
      <Field label="Título" name="titulo">
        <Input name="titulo" required defaultValue={link?.titulo} />
      </Field>
      <Field label="URL" name="url">
        <Input name="url" type="url" required defaultValue={link?.url} />
      </Field>
      <Field label="Data (opcional)" name="data">
        <Input name="data" type="date" defaultValue={link?.data ?? ""} />
      </Field>
      <Field label="Fonte (obrigatório)" name="fonte_url">
        <Input name="fonte_url" type="url" required defaultValue={link?.fonte_url ?? ""} />
      </Field>
      <BotaoSalvar />
    </form>
  );
}
