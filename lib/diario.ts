// Lógica do "Diário do vídeo" e da "Trilha dos 100 vídeos" (etapa 6 do MAPA DE ETAPAS). Funções puras, sem rede.
// Regras (IDEIAS.md): celebrar o que o criador controla (constância e aprendizado), nunca os números de visualização;
// padrões só com dados de verdade (mínimo 10 registros e a palavra em 3 registros), sempre com o aviso "pode ser acaso".

export type Entrada = { id: string; date: string; title: string; funcionou: string; diferente: string; testar: string };

const PARADAS = new Set(("para pela pelo pelos pelas com sem sobre entre depois antes porque como mais menos muito muita muitos muitas " +
  "isso isto essa esse esta este aquele aquela ainda tambem quando onde qual quais seria fazer feito fiz fica ficou foi foram vou vai " +
  "tinha tenho temos ter uma uns umas dos das nos nas aos seu sua seus suas meu minha meus minhas nao sim so mas que por tem ser estar " +
  "estava estou deve ficar deixar coisa coisas vez vezes bem pouco bastante quase sempre agora hoje video videos proximo proxima").split(" "));

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export type Padrao = { palavra: string; vezes: number };

// Palavras (4+ letras, fora as comuns) que aparecem em pelo menos `minimo` registros diferentes, no campo escolhido.
// Só mostra algo com 10 ou mais registros; abaixo disso devolve lista vazia.
export function padroes(entradas: Entrada[], campo: "funcionou" | "diferente" | "testar", minimo = 3, maximo = 3): Padrao[] {
  if (entradas.length < 10) return [];
  const contagem = new Map<string, { palavra: string; vezes: number }>();
  for (const e of entradas) {
    const vistas = new Set<string>();
    for (const w of (e[campo] || "").toLowerCase().split(/[^\p{L}]+/u)) {
      if (w.length < 4) continue;
      const k = norm(w);
      if (PARADAS.has(k) || vistas.has(k)) continue;
      vistas.add(k);
      const c = contagem.get(k);
      if (c) c.vezes++; else contagem.set(k, { palavra: w, vezes: 1 });
    }
  }
  return [...contagem.values()].filter((c) => c.vezes >= minimo).sort((a, b) => b.vezes - a.vezes || a.palavra.localeCompare(b.palavra)).slice(0, maximo);
}

// Mensagem de reconhecimento a cada 5 vídeos publicados (n é múltiplo de 5).
export function mensagemDoSelo(n: number): string {
  if (n >= 100) return "Cem vídeos no ar. A trilha está completa, e o canal que você construiu é a prova.";
  if (n === 5) return "Cinco vídeos no ar. Você não está esperando a perfeição: está construindo um canal.";
  if (n % 10 === 0) return `${n} vídeos no ar: mais um bloco completo. Escolha uma coisa para treinar no próximo.`;
  return `${n} vídeos no ar. Cada um ensinou algo que nenhum plano ensinaria.`;
}

export const SUGESTOES_DE_META = [
  "gravar sem travar",
  "melhorar o áudio",
  "acertar o gancho dos primeiros segundos",
  "escrever títulos que fazem clicar",
  "manter o ritmo de publicação",
];

export const blocoDe = (n: number) => Math.min(10, Math.floor(n / 10) + 1); // bloco em andamento (1 a 10) para n vídeos publicados
export const noBloco = (n: number) => (n >= 100 ? 10 : n % 10);              // quantos já saíram no bloco em andamento
