export function Field({
  label,
  name,
  children,
}: {
  label: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={name} className="flex flex-col gap-1 text-sm">
      <span className="text-ink-soft">{label}</span>
      {children}
    </label>
  );
}

const CLASSE_INPUT =
  "border border-line bg-paper px-3 py-1.5 font-mono text-sm focus:border-accent";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={CLASSE_INPUT} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return <textarea {...props} className={CLASSE_INPUT} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={CLASSE_INPUT} />;
}

export function BotaoSalvar({ children = "Salvar" }: { children?: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="self-start border border-accent bg-accent-soft px-4 py-1.5 text-sm text-accent"
    >
      {children}
    </button>
  );
}

export function ErroForm({ mensagem }: { mensagem?: string }) {
  if (!mensagem) return null;
  return (
    <p className="border border-warm bg-warm-soft px-3 py-2 text-sm text-warm">
      {mensagem}
    </p>
  );
}
