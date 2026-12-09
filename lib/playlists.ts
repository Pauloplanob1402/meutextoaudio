// Agrupa títulos por palavra em comum (não entende o sentido do texto).
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const PARADAS = new Set("para pela pelo como mais menos muito sobre entre depois antes porque quando onde qual voce video videos canal fazer isso essa esse seus suas minha meus nunca sempre melhor coisas parte".split(" "));
export function agrupar(titulos: string[]) {
  const itens = titulos.map((t) => ({ t, chaves: new Map(t.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4 && !PARADAS.has(norm(w))).map((w) => [norm(w).slice(0, 5), w.toLowerCase()])) }));
  let soltos = itens;
  const grupos: { tema: string; titulos: string[] }[] = [];
  for (;;) {
    const conta = new Map<string, number>();
    for (const i of soltos) for (const k of i.chaves.keys()) conta.set(k, (conta.get(k) || 0) + 1);
    const top = [...conta].sort((a, b) => b[1] - a[1])[0];
    if (!top || top[1] < 2) break;
    const dentro = soltos.filter((i) => i.chaves.has(top[0]));
    grupos.push({ tema: dentro[0].chaves.get(top[0])!, titulos: dentro.map((i) => i.t) });
    soltos = soltos.filter((i) => !i.chaves.has(top[0]));
  }
  return { grupos, orfaos: soltos.map((i) => i.t) };
}
