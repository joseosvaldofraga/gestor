import { BotaoSalvar, ErroForm, Field, Input, Textarea } from "@/components/admin/field";
import type { Gestora } from "@/lib/queries";

export function GestoraForm({
  action,
  gestora,
  erro,
}: {
  action: (formData: FormData) => void;
  gestora?: Gestora;
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Nome" name="nome">
        <Input name="nome" required defaultValue={gestora?.nome} />
      </Field>
      <Field label="Slug (minúsculo, com hífen, sem acento)" name="slug">
        <Input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={gestora?.slug} />
      </Field>
      <Field label="País" name="pais">
        <Input name="pais" defaultValue={gestora?.pais ?? "Brasil"} />
      </Field>
      <Field label="CNPJ (só dígitos — deixe vazio se gestora estrangeira)" name="cnpj">
        <Input name="cnpj" pattern="[0-9]{14}" defaultValue={gestora?.cnpj ?? ""} />
      </Field>
      <Field label="Site" name="site_url">
        <Input name="site_url" type="url" defaultValue={gestora?.site_url ?? ""} />
      </Field>
      <Field label="Página de cartas" name="cartas_url">
        <Input name="cartas_url" type="url" defaultValue={gestora?.cartas_url ?? ""} />
      </Field>
      <Field label="Descrição" name="descricao">
        <Textarea name="descricao" rows={3} defaultValue={gestora?.descricao ?? ""} />
      </Field>
      <Field label="Fonte (obrigatório — de onde vem esse cadastro)" name="fonte_url">
        <Input name="fonte_url" type="url" required defaultValue={gestora?.fonte_url ?? ""} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="ativo" defaultChecked={gestora?.ativo ?? true} />
        Ativo (aparece no site)
      </label>
      <BotaoSalvar />
    </form>
  );
}
