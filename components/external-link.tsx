import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// Regra inviolável 10: todo link externo com target=_blank e
// rel="noopener noreferrer". Centralizado aqui para nunca esquecer.
export function ExternalLink({ href, children, className, ...rest }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
