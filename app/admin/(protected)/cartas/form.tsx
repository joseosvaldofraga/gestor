import { BotaoSalvar, ErroForm, Field, Input, Select } from "@/components/admin/field";
import { ROTULO_CARTA_TIPO } from "@/lib/format";
import type { Carta } from "@/lib/queries";

type OpcaoGestora = { id: string; nome: string };
type OpcaoFundo = { id: string; nome: string; gestora_id: string; gestora: { nome: string } | null };

export function CartaForm({
  action,
  carta,
  gestoras,
  fundos,
  erro,
}: {
  action: (formData: FormData) => void;
  carta?: Carta;
  gestoras: OpcaoGestora[];
  fundos: OpcaoFundo[];
  erro?: string;
}) {
  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      <ErroForm mensagem={erro} />
      <Field label="Gestora" name="gestora_id">
        <Select name="gestora_id" required defaultValue={carta?.gestora_id ?? ""}>
          <option value="" disabled>selecione</option>
          {gestoras.map((g) => (
            <option key={g.id} value={g.id}>{g.nome}</option>
          ))}
        </Select>
      </Field>
      <Field label="Fundo (opcional — precisa ser da mesma gestora)" name="fundo_id">
        <Select name="fundo_id" defaultValue={carta?.fundo_id ?? ""}>
          <option value="">— nenhum —</option>
          {fundos.map((f) => (
            <option key={f.id} value={f.id}>
              {f.nome} — {f.gestora?.nome}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Título" name="titulo">
        <Input name="titulo" required defaultValue={carta?.titulo} />
      </Field>
      <Field label="Data de referência" name="data_referencia">
        <Input name="data_referencia" type="date" required defaultValue={carta?.data_referencia} />
      </Field>
      <Field label="Tipo" name="tipo">
        <Select name="tipo" required defaultValue={carta?.tipo ?? ""}>
          <option value="" disabled>selecione</option>
          {Object.entries(ROTULO_CARTA_TIPO).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>{rotulo}</option>
          ))}
        </Select>
      </Field>
      <Field label="URL original (fonte)" name="url_original">
        <Input name="url_original" type="url" required defaultValue={carta?.url_original} />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="restrita" defaultChecked={carta?.restrita ?? true} />
        Restrita (fundo exclusivo p/ investidor qualificado — em dúvida, deixe marcado)
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="verificar_agora" />
        Confirmo que acabei de verificar essa fonte agora
      </label>
      {carta?.verificada_em && (
        <p className="font-mono text-xs text-ink-soft">
          Última verificação: {new Date(carta.verificada_em).toLocaleString("pt-BR")}
        </p>
      )}
      <BotaoSalvar />
    </form>
  );
}
