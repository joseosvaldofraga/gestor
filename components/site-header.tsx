import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-4">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Rastro
        </Link>

        <form
          action="/"
          method="get"
          role="search"
          className="order-3 w-full sm:order-none sm:ml-4 sm:w-auto sm:flex-1 sm:max-w-sm"
        >
          <input
            type="search"
            name="q"
            placeholder="Buscar gestor, gestora ou fundo"
            className="w-full rounded-sm border border-line bg-surface px-3 py-1.5 font-mono text-sm text-ink placeholder:text-ink-soft focus:border-accent"
          />
        </form>

        <nav className="ml-auto flex items-center gap-4 font-mono text-sm">
          <Link href="/cartas" className="text-ink-soft hover:text-accent">
            Cartas
          </Link>
          <Link href="/sobre" className="text-ink-soft hover:text-accent">
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  );
}
