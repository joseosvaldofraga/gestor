export function Badge({
  children,
  tone = "accent",
}: {
  children: React.ReactNode;
  tone?: "accent" | "warm";
}) {
  const cores =
    tone === "warm"
      ? "bg-warm-soft text-warm"
      : "bg-accent-soft text-accent";
  return (
    <span
      className={`inline-block rounded-sm px-1.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wide ${cores}`}
    >
      {children}
    </span>
  );
}
