import { enviarLinkAcesso } from "./actions";

export const metadata = { title: "Entrar" };

export default async function AdminLoginPage(
  props: PageProps<"/admin/login">,
) {
  const sp = await props.searchParams;

  return (
    <div className="mx-auto flex max-w-sm flex-col justify-center px-4 py-24">
      <h1 className="mb-6 font-display text-xl font-semibold">
        Acesso administrativo
      </h1>

      {sp.enviado ? (
        <p className="border border-line bg-surface p-4 text-sm text-ink-soft">
          Se o e-mail estiver na lista de acesso, um link de entrada foi
          enviado. Confira sua caixa de entrada.
        </p>
      ) : (
        <form action={enviarLinkAcesso} className="flex flex-col gap-3">
          <input
            type="email"
            name="email"
            required
            placeholder="seu@email.com"
            className="border border-line bg-paper px-3 py-2 font-mono text-sm"
          />
          <button
            type="submit"
            className="border border-accent bg-accent-soft px-3 py-2 text-sm text-accent"
          >
            Enviar link de acesso
          </button>
          {sp.erro && (
            <p className="text-sm text-warm">
              Não consegui enviar o link. Tenta de novo.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
