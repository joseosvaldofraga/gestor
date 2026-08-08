"use client";

export function BotaoExcluir({
  children = "excluir",
}: {
  children?: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm("Excluir mesmo? Isso não pode ser desfeito.")) {
          e.preventDefault();
        }
      }}
      className="font-mono text-xs text-warm hover:underline"
    >
      {children}
    </button>
  );
}
