import { BotaoSalvar, ErroForm, Field, Input } from "@/components/admin/field";
import type { Gestor } from "@/lib/queries";

export function GestorForm({
  action,
  gestor,
  erro,
}: {
  action: (formData: FormData) => void;
  gestor?: Gestor;
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Nome" name="nome">
        <Input name="nome" required defaultValue={gestor?.nome} />
      </Field>
      <Field label="Slug (minúsculo, com hífen, sem acento)" name="slug">
        <Input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={gestor?.slug} />
      </Field>
      <Field label="X / Twitter (sem @)" name="x_handle">
        <Input name="x_handle" defaultValue={gestor?.x_handle ?? ""} />
      </Field>
      <Field label="LinkedIn" name="linkedin_url">
        <Input name="linkedin_url" type="url" defaultValue={gestor?.linkedin_url ?? ""} />
      </Field>
      <Field label="Substack" name="substack_url">
        <Input name="substack_url" type="url" defaultValue={gestor?.substack_url ?? ""} />
      </Field>
      <Field label="Fonte (obrigatório — de onde vem esse cadastro)" name="fonte_url">
        <Input name="fonte_url" type="url" required defaultValue={gestor?.fonte_url ?? ""} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="ativo" defaultChecked={gestor?.ativo ?? true} />
        Ativo (aparece no site)
      </label>
      <BotaoSalvar />
    </form>
  );
}
