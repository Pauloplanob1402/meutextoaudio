// Planejador de Cortes por Link: funções puras, sem baixar vídeo ou áudio.
// A ferramenta só guarda os tempos escolhidos e monta links/texto/CSV.

import { clock, timeLink } from "./sistema3";

export type CortePlanejado = {
  id: string;
  videoId: string;
  inicio: number; // segundos
  fim: number; // segundos
  titulo: string;
  nota: string;
};

export const duracaoCorte = (c: Pick<CortePlanejado, "inicio" | "fim">) =>
  Math.max(0, Math.round(c.fim) - Math.round(c.inicio));

export function textoDoCorte(c: CortePlanejado, indice?: number): string {
  const linhas = [
    `${indice ? `${indice}. ` : ""}${c.titulo || "Corte sem título"}`,
    `Início: ${clock(c.inicio)} · Fim: ${clock(c.fim)} · Duração: ${clock(duracaoCorte(c))}`,
    `Link: ${timeLink(c.videoId, c.inicio)}`,
  ];
  if (c.nota.trim()) linhas.push(`Legenda/observação: ${c.nota.trim()}`);
  return linhas.join("\n");
}

export function textoDaLista(cortes: CortePlanejado[]): string {
  if (!cortes.length) return "";
  return [
    "Plano de cortes — Sauim",
    "",
    ...cortes.map((c, i) => textoDoCorte(c, i + 1)),
  ].join("\n\n");
}

const csvCell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

export function csvDaLista(cortes: CortePlanejado[]): string {
  const linhas = [
    ["titulo", "inicio", "fim", "duracao_segundos", "legenda_observacao", "link"].map(csvCell).join(","),
    ...cortes.map((c) =>
      [c.titulo, clock(c.inicio), clock(c.fim), duracaoCorte(c), c.nota, timeLink(c.videoId, c.inicio)]
        .map(csvCell)
        .join(","),
    ),
  ];
  return linhas.join("\r\n");
}

export function validarCorte(inicio: number | null, fim: number | null): string {
  if (inicio === null) return "Marque o início do corte.";
  if (fim === null) return "Marque o fim do corte.";
  if (fim <= inicio) return "O fim precisa ser depois do início.";
  return "";
}
