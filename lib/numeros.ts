// Números do canal: contas simples sobre o que o criador digita. Sem faixas de "bom" ou "ruim".
export type Ponto = { s: number; p: number };
// Uma linha por ponto: "0:30 65" ou "30 65%"
export function lerPontos(texto: string): { pontos: Ponto[]; erros: string[] } {
  const mapa = new Map<number, number>(); const erros: string[] = [];
  for (const linha of texto.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const m = linha.match(/^(?:(\d+):([0-5]\d)|(\d+))\s*[\s;=-]\s*(\d+(?:[.,]\d+)?)\s*%?$/);
    if (!m) { erros.push(linha); continue; }
    mapa.set(m[3] ? Number(m[3]) : Number(m[1]) * 60 + Number(m[2]), Number(m[4].replace(",", ".")));
  }
  return { pontos: [...mapa].map(([s, p]) => ({ s, p })).sort((a, b) => a.s - b.s), erros };
}
export function maiorQueda(pts: Ponto[]) {
  let q: { de: Ponto; ate: Ponto; queda: number } | null = null;
  for (let i = 1; i < pts.length; i++) { const d = pts[i - 1].p - pts[i].p; if (d > 0 && (!q || d > q.queda)) q = { de: pts[i - 1], ate: pts[i], queda: d }; }
  return q;
}
// % no segundo pedido, estimada entre os dois pontos vizinhos; null se não houver pontos dos dois lados
export function noSegundo(pts: Ponto[], s: number) {
  const b = pts.findIndex((x) => x.s >= s);
  if (b < 0) return null;
  if (pts[b].s === s) return pts[b].p;
  if (b === 0) return null;
  const a = pts[b - 1];
  return a.p + ((pts[b].p - a.p) * (s - a.s)) / (pts[b].s - a.s);
}
export const tempo = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
// trecho aproximado do roteiro naquele intervalo, a 150 palavras por minuto
export const trecho = (roteiro: string, de: number, ate: number) => roteiro.trim().split(/\s+/).slice(Math.floor(de * 2.5), Math.min(Math.ceil(ate * 2.5), Math.floor(de * 2.5) + 60)).join(" ");
