const MESES = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

// Datas do Postgres chegam como "YYYY-MM-DD" — parse manual evita o
// deslocamento de fuso que `new Date("YYYY-MM-DD")` (UTC) causaria ao
// exibir em America/Sao_Paulo.
function partesData(data: string) {
  const [ano, mes, dia] = data.split("-").map(Number);
  return { ano, mes, dia };
}

export function formatMesAno(data: string): string {
  const { ano, mes } = partesData(data);
  return `${MESES[mes - 1]} ${ano}`;
}

export function formatDataCompleta(data: string): string {
  const { ano, mes, dia } = partesData(data);
  return `${dia} ${MESES[mes - 1]} ${ano}`;
}

export function formatIntervalo(inicio: string, fim: string | null): string {
  const de = partesData(inicio).ano;
  if (!fim) return `${de} — atual`;
  const ate = partesData(fim).ano;
  return de === ate ? `${de}` : `${de} — ${ate}`;
}

export const ROTULO_CARTA_TIPO: Record<string, string> = {
  mensal: "Mensal",
  trimestral: "Trimestral",
  anual: "Anual",
  especial: "Especial",
};

export const ROTULO_LINK_TIPO: Record<string, string> = {
  podcast: "Podcast",
  entrevista: "Entrevista",
  perfil: "Perfil",
  evento: "Evento",
};
