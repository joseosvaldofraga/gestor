import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  // Select simples (não head+count): requisições HEAD do PostgREST não
  // trazem corpo, então erros de tabela ausente não são confiáveis via count.
  const { data, error } = await supabase.from("gestora").select("id");
  const count = data?.length ?? 0;

  return (
    <div className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Rastro</h1>
      <p className="text-neutral-600">
        Biblioteca curada de gestores de investimento. Fundação do projeto em
        construção — páginas públicas vêm na próxima fatia.
      </p>
      <p className="rounded-md bg-neutral-100 px-3 py-2 font-mono text-sm text-neutral-700">
        {error
          ? `Supabase ainda não conectado ou migration pendente: ${error.message}`
          : `Conexão com Supabase ok — ${count ?? 0} gestora(s) cadastrada(s).`}
      </p>
    </div>
  );
}
