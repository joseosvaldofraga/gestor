import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { sair } from "./actions";

const ITENS = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/gestoras", label: "Gestoras" },
  { href: "/admin/gestores", label: "Gestores" },
  { href: "/admin/vinculos", label: "Vínculos" },
  { href: "/admin/fundos", label: "Fundos" },
  { href: "/admin/cartas", label: "Cartas" },
  { href: "/admin/links", label: "Links externos" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <nav className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
          {ITENS.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink-soft hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={sair} className="flex items-center gap-3 font-mono text-xs text-ink-soft">
          <span>{user.email}</span>
          <button type="submit" className="hover:text-accent">
            sair
          </button>
        </form>
      </div>
      {children}
    </div>
  );
}
