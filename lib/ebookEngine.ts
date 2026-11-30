// Motor do "Meu e-book": organiza os conteúdos em capítulos e confere o texto, tudo por regras (sem IA, sem enviar nada).
// Como funciona o agrupamento: cada texto vira uma lista de palavras importantes (TF-IDF: uma palavra pesa mais quando
// aparece muito neste texto e pouco nos outros); textos parecidos ficam no mesmo capítulo (agrupamento por semelhança,
// com limite de tamanho para os capítulos não ficarem desiguais). O título do capítulo sai das palavras que mais o distinguem.
import type { EbookItem } from "./ebook";

// ---------------- limpeza e palavras ----------------

export type Para = { kind: "h" | "p"; text: string };

const URL_RE = /https?:\/\/\S+|www\.\S+/gi;
const TIME_LINE_RE = /^\s*[-•*]?\s*(?:\d{1,2}:)?\d{1,2}:\d{2}\b/; // linha de capítulo do YouTube: "00:00 Introdução"

// Texto bruto -> parágrafos limpos. Tira marcadores de pausa [..], links, #hashtags e linhas só de horário.
export function toParagraphs(raw: string): Para[] {
  const lines = raw.replace(/\r\n/g, "\n").replace(/\[[^\]]*\]/g, " ").split("\n");
  const out: Para[] = [];
  let buf: string[] = [];
  const flush = () => {
    const t = buf.join(" ").replace(/\s+/g, " ").trim();
    buf = [];
    if (t) out.push({ kind: "p", text: t });
  };
  for (const l0 of lines) {
    if (TIME_LINE_RE.test(l0)) continue;
    const l = l0.replace(URL_RE, "").replace(/(^|\s)#[\p{L}\p{N}_]+/gu, " ").replace(/[ \t]+/g, " ").trim();
    if (!l) { flush(); continue; }
    // linha curta sem pontuação final, logo antes de um texto: subtítulo
    const isHeading = l.length <= 70 && !/[.!?;,:…]$/.test(l) && buf.length === 0;
    if (isHeading && out.length >= 0) { flush(); out.push({ kind: "h", text: l.replace(/^[#*_>\-\s]+/, "") || l }); continue; }
    buf.push(l.replace(/^[-•*]\s+/, "• "));
  }
  flush();
  // subtítulo no fim do texto, sem nada depois, volta a ser parágrafo
  while (out.length && out[out.length - 1].kind === "h") { const x = out.pop()!; out.push({ kind: "p", text: x.text }); break; }
  return out;
}

export const plainText = (paras: Para[]) => paras.map((p) => p.text).join("\n\n");
export const countWords = (t: string) => (t.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;

const STOP = new Set(("a ao aos aquela aquelas aquele aqueles aquilo as até com como da das de dela delas dele deles depois do dos e é ela elas ele eles em entre era eram essa essas esse esses esta estas este estes eu foi foram há isso isto já lhe lhes mais mas me mesmo meu meus minha minhas muito na nas nem no nos nós nossa nossas nosso nossos num numa não o os ou para pela pelas pelo pelos por qual quando que quem se sem ser seu seus só sua suas também te tem têm tinha tinham tu tua tuas um uma umas uns você vocês vos "
  + "aí ali aqui assim bem cada coisa coisas então fazer faz fez ficar fica ficou ir isso lá nada onde ora outra outras outro outros pode podem poder porque pra qualquer sobre sempre ser são tão tanto toda todas todo todos tudo vai vão vez vezes ainda agora ante após até apenas além "
  + "tipo né tá pro pros dessa desse desta deste disso disto nesse nessa neste nesta nisso nisto dum duma deles delas aonde pois porém portanto contudo todavia sendo estar está estão estava estou estamos tenho temos ter terá será seria foram sido tendo havia haver hoje ontem amanhã dia dias ano anos mês meses vídeo vídeos precisa precisam precisamos deve devem escolha escolher escolhe melhor melhora parte forma jeito usar uso usa use assunto tema exemplo pode podem fazer dica dicas público").split(/\s+/));

// chave de comparação: sem acento, minúscula, plural simples removido
function stem(w: string): string {
  let s = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (s.length > 5 && s.endsWith("oes")) s = s.slice(0, -3) + "ao";
  else if (s.length > 5 && s.endsWith("aes")) s = s.slice(0, -3) + "ao";
  else if (s.length > 4 && s.endsWith("s") && !s.endsWith("ss")) s = s.slice(0, -1);
  return s;
}

type Tok = { stem: string; surface: string };
function tokens(text: string): Tok[] {
  const out: Tok[] = [];
  for (const m of text.matchAll(/[\p{L}][\p{L}'’-]*/gu)) {
    const w = m[0].toLowerCase();
    if (w.length < 4 || STOP.has(w)) continue;
    out.push({ stem: stem(w), surface: w });
  }
  return out;
}

// ---------------- agrupamento em capítulos ----------------

type Vec = Map<string, number>;
const cos = (a: Vec, b: Vec) => {
  let dot = 0, na = 0, nb = 0;
  for (const [, v] of a) na += v * v;
  for (const [, v] of b) nb += v * v;
  for (const [k, v] of a) { const w = b.get(k); if (w) dot += v * w; }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
};

export type Analysis = { vecs: Vec[]; surface: Map<string, string> };

export function analyze(texts: string[]): Analysis {
  const toks = texts.map(tokens);
  const surfaceCount = new Map<string, Map<string, number>>();
  const df = new Map<string, number>();
  const tfs = toks.map((ts) => {
    const tf: Vec = new Map();
    const seen = new Set<string>();
    for (const t of ts) {
      tf.set(t.stem, (tf.get(t.stem) || 0) + 1);
      seen.add(t.stem);
      const m = surfaceCount.get(t.stem) || new Map<string, number>();
      m.set(t.surface, (m.get(t.surface) || 0) + 1);
      surfaceCount.set(t.stem, m);
    }
    for (const s of seen) df.set(s, (df.get(s) || 0) + 1);
    return { tf, n: ts.length || 1 };
  });
  const N = texts.length;
  const vecs = tfs.map(({ tf, n }) => {
    const v: Vec = new Map();
    for (const [s, c] of tf) v.set(s, (c / n) * (Math.log((N + 1) / ((df.get(s) || 0) + 1)) + 1));
    return v;
  });
  const surface = new Map<string, string>();
  for (const [s, m] of surfaceCount) surface.set(s, [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)[0][0]);
  return { vecs, surface };
}

// Divide n textos em k grupos de semelhança. Devolve listas de índices (ordenadas pela ordem em que foram guardados).
export function clusterItems(vecs: Vec[], k: number): number[][] {
  const n = vecs.length;
  k = Math.max(1, Math.min(k, n));
  let groups: number[][] = vecs.map((_, i) => [i]);
  let maxSize = Math.ceil((n / k) * 1.5);
  const sim = (a: number[], b: number[]) => {
    let s = 0;
    for (const i of a) for (const j of b) s += cos(vecs[i], vecs[j]);
    return s / (a.length * b.length);
  };
  while (groups.length > k) {
    let best = -1, bi = -1, bj = -1;
    for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
      if (groups[i].length + groups[j].length > maxSize) continue;
      // empate: prefere unir textos vizinhos na ordem em que foram guardados
      const s = sim(groups[i], groups[j]) + 1e-6 / (1 + Math.abs(Math.min(...groups[i]) - Math.min(...groups[j])));
      if (s > best) { best = s; bi = i; bj = j; }
    }
    if (bi < 0) { maxSize++; continue; } // nenhum par cabe: afrouxa o limite
    groups[bi] = [...groups[bi], ...groups[bj]].sort((a, b) => a - b);
    groups.splice(bj, 1);
  }
  // equilíbrio: nenhum capítulo fica com muito menos textos que os outros (evita capítulo de 1 texto só)
  const minSize = Math.max(1, Math.floor((n / k) * 0.6));
  const simTo = (i: number, g: number[]) => {
    const o = g.filter((x) => x !== i);
    return o.length ? o.reduce((t, j) => t + cos(vecs[i], vecs[j]), 0) / o.length : 0;
  };
  for (let guard = 0; guard < n * 3; guard++) {
    const small = groups.filter((g) => g.length < minSize).sort((a, b) => a.length - b.length)[0];
    if (!small) break;
    const donors = groups.filter((g) => g !== small && g.length > minSize);
    if (!donors.length) break;
    let best = -Infinity, from: number[] | null = null, pick = -1;
    for (const d of donors) for (const i of d) {
      const gain = simTo(i, small) - simTo(i, d);
      if (gain > best) { best = gain; from = d; pick = i; }
    }
    if (!from) break;
    from.splice(from.indexOf(pick), 1);
    small.push(pick);
    small.sort((a, b) => a - b);
  }
  return groups.map((g) => g).sort((a, b) => a[0] - b[0]);
}

export const suggestedChapters = (n: number) => Math.max(1, Math.min(Math.round(n / 3), 12, n));

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// Palavras que mais distinguem um grupo de textos (para nome de capítulo e do livro)
export function keywordsOf(an: Analysis, idx: number[], top = 3): string[] {
  const sum = new Map<string, number>();
  for (const i of idx) for (const [s, v] of an.vecs[i]) sum.set(s, (sum.get(s) || 0) + v);
  return [...sum.entries()].sort((a, b) => b[1] - a[1]).slice(0, top).map(([s]) => an.surface.get(s) || s);
}

// Três ideias de título de capítulo, da mais simples à mais "de livro"
export function chapterTitleIdeas(kws: string[], firstItemTitle?: string): string[] {
  const [a, b] = kws;
  const out: string[] = [];
  if (a && b) out.push(`${cap(a)} e ${b}`);
  if (a) out.push(`O essencial sobre ${a}`);
  if (a) out.push(`${cap(a)} na prática`);
  if (firstItemTitle && firstItemTitle.length <= 60) out.push(firstItemTitle.replace(/[.…]+$/, ""));
  return [...new Set(out)].slice(0, 4);
}

export function bookTitleIdeas(kws: string[], n: number): string[] {
  const [a, b] = kws;
  if (!a) return [];
  const out = [`${cap(a)}: o essencial`, `Guia prático de ${a}`, `${n} lições sobre ${a}`, `Tudo o que você precisa saber sobre ${a}`];
  if (b) out.splice(1, 0, `${cap(a)} e ${b} sem complicação`);
  return out.slice(0, 5);
}

export type Chapter = { id: string; title: string; itemIds: string[] };

// Organiza os conteúdos em capítulos. `k` = quantos capítulos (padrão: 1 a cada 3 textos).
export function organize(items: EbookItem[], k = suggestedChapters(items.length)): { chapters: Chapter[]; an: Analysis } {
  const an = analyze(items.map((i) => plainText(toParagraphs(i.text))));
  const groups = clusterItems(an.vecs, k);
  const chapters = groups.map((g, n) => {
    const kws = keywordsOf(an, g);
    return { id: `c${n + 1}-${items[g[0]].id}`, title: chapterTitleIdeas(kws, g.length === 1 ? items[g[0]].title : undefined)[0] || `Capítulo ${n + 1}`, itemIds: g.map((i) => items[i].id) };
  });
  return { chapters, an };
}

// ---------------- o livro ----------------

export type BookMeta = { title: string; subtitle: string; author: string; audience: string; promise: string; intro: string; conclusion: string; about: string; cta: string; ctaLink: string };
export type BookSection = { title: string; paras: Para[]; kind: "front" | "chapter" | "back" };
export type Book = { meta: BookMeta; sections: BookSection[]; year: number };

export const emptyMeta = (): BookMeta => ({ title: "", subtitle: "", author: "", audience: "", promise: "", intro: "", conclusion: "", about: "", cta: "", ctaLink: "" });

// Modelos de texto (a pessoa edita). Tom formal, sem prometer o que o livro não entrega.
export function defaultIntro(m: BookMeta, n: number, k: number): string {
  const publico = m.audience.trim() ? `, pensados para ${m.audience.trim()}` : "";
  const prom = m.promise.trim() ? ` A proposta é direta: ${m.promise.trim().replace(/[.!]+$/, "")}.` : "";
  return `Este e-book reúne ${n} ${n === 1 ? "conteúdo" : "conteúdos"} organizados em ${k} ${k === 1 ? "capítulo" : "capítulos"}${publico}.${prom}\n\nCada capítulo pode ser lido separadamente, mas a sequência foi pensada para que as ideias se complementem. Leia com calma, anote o que fizer sentido para a sua realidade e coloque em prática um passo de cada vez.`;
}
export function defaultConclusion(m: BookMeta): string {
  const cta = m.cta.trim() ? `\n\n${m.cta.trim()}${m.ctaLink.trim() ? " " + m.ctaLink.trim() : ""}` : "";
  return `Chegamos ao fim desta leitura. O mais importante agora é aplicar o que você viu: escolha uma ideia, coloque-a em prática ainda esta semana e observe os resultados.\n\nObrigado por ler até aqui.${cta}`;
}

export function assemble(meta: BookMeta, chapters: Chapter[], items: EbookItem[], year = new Date().getFullYear()): Book {
  const byId = new Map(items.map((i) => [i.id, i]));
  const sections: BookSection[] = [];
  const nItems = chapters.reduce((n, c) => n + c.itemIds.filter((id) => byId.has(id)).length, 0);
  const intro = meta.intro.trim() || defaultIntro(meta, nItems, chapters.length);
  sections.push({ title: "Apresentação", kind: "front", paras: toParas(intro) });
  chapters.forEach((c, n) => {
    const paras: Para[] = [];
    const its = c.itemIds.map((id) => byId.get(id)).filter(Boolean) as EbookItem[];
    its.forEach((it) => {
      const ps = toParagraphs(it.text);
      // com mais de um texto no capítulo, cada um ganha seu subtítulo (o título que a pessoa deu)
      if (its.length > 1) paras.push({ kind: "h", text: it.title });
      paras.push(...(ps[0]?.kind === "h" && its.length > 1 && ps[0].text.toLowerCase() === it.title.toLowerCase().replace(/…$/, "") ? ps.slice(1) : ps));
    });
    sections.push({ title: `Capítulo ${n + 1}: ${c.title}`, kind: "chapter", paras });
  });
  sections.push({ title: "Conclusão", kind: "back", paras: toParas(meta.conclusion.trim() || defaultConclusion(meta)) });
  if (meta.about.trim()) sections.push({ title: "Sobre o autor", kind: "back", paras: toParas(meta.about) });
  return { meta, sections, year };
}

function toParas(t: string): Para[] {
  return t.split(/\n{2,}/).map((s) => s.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean).map((text) => ({ kind: "p" as const, text }));
}

export const bookWords = (b: Book) => b.sections.reduce((n, s) => n + s.paras.reduce((m, p) => m + countWords(p.text), 0), 0);

// ---------------- mentor de escrita (sem IA) ----------------

export type Tip = { level: "ok" | "atencao" | "dica"; text: string };

const INFORMAL: [RegExp, string][] = [
  [/\ba gente\b/gi, "“a gente” (prefira “nós”)"],
  [/\btipo\b(?=[ ,.])/gi, "“tipo” usado como muleta"],
  [/\bné\b/gi, "“né”"],
  [/\bpra\b/gi, "“pra” (prefira “para”)"],
  [/\btá\b/gi, "“tá” (prefira “está”)"],
  [/\bvc\b|\bvcs\b/gi, "“vc” (prefira “você”)"],
  [/\bpq\b/gi, "“pq” (prefira “porque”)"],
  [/\bgalera\b/gi, "“galera”"],
  [/\bblz\b|\bvlw\b/gi, "gíria de mensagem"],
];

const sentences = (t: string) => t.split(/(?<=[.!?…])\s+/).map((s) => s.trim()).filter(Boolean);

export function mentor(book: Book, itemCount: number): Tip[] {
  const tips: Tip[] = [];
  const all = book.sections.flatMap((s) => s.paras.map((p) => p.text));
  const words = bookWords(book);
  const pages = Math.max(1, Math.round(words / 230));
  const m = book.meta;

  // tamanho
  tips.push({
    level: words < 1500 ? "dica" : "ok",
    text: words < 1500
      ? `Seu livro tem ${words.toLocaleString("pt-BR")} palavras (cerca de ${pages} páginas). É um mini e-book, bom como material de brinde para atrair leitores. Para vender, acrescente mais conteúdos: livros curtos costumam ter a partir de 5.000 palavras.`
      : words < 10000
        ? `Seu livro tem ${words.toLocaleString("pt-BR")} palavras (cerca de ${pages} páginas): um e-book curto e objetivo, bom para um assunto específico.`
        : `Seu livro tem ${words.toLocaleString("pt-BR")} palavras (cerca de ${pages} páginas): um e-book completo.`,
  });

  // equilíbrio entre capítulos
  const ch = book.sections.filter((s) => s.kind === "chapter").map((s) => ({ t: s.title, w: s.paras.reduce((n, p) => n + countWords(p.text), 0) }));
  if (ch.length >= 3) {
    const med = [...ch].sort((a, b) => a.w - b.w)[Math.floor(ch.length / 2)].w;
    const big = ch.filter((c) => c.w > med * 2.2), small = ch.filter((c) => c.w < med * 0.35);
    if (big.length || small.length) tips.push({ level: "atencao", text: `Os capítulos estão desiguais: ${[...big.map((c) => `“${c.t}” é muito maior que a média`), ...small.map((c) => `“${c.t}” é muito menor que a média`)].join("; ")}. Mova textos entre capítulos ou junte os menores.` });
    else tips.push({ level: "ok", text: "Os capítulos têm tamanhos parecidos, o que dá ritmo à leitura." });
  }

  // frases longas
  const sents = all.flatMap(sentences);
  const long = sents.filter((s) => countWords(s) > 35);
  if (long.length) tips.push({ level: "atencao", text: `${long.length} ${long.length === 1 ? "frase tem" : "frases têm"} mais de 35 palavras e cansam o leitor. Exemplo: “${long[0].slice(0, 90)}…”. Divida em duas.` });
  else if (sents.length) tips.push({ level: "ok", text: "Nenhuma frase passa de 35 palavras." });

  // tom formal
  const joined = all.join("\n");
  const hits = INFORMAL.map(([re, name]) => ({ name, n: (joined.match(re) || []).length })).filter((h) => h.n > 0);
  if (hits.length) tips.push({ level: "atencao", text: `Há expressões informais: ${hits.map((h) => `${h.name} (${h.n}x)`).join(", ")}. Num livro, o tom mais formal costuma passar mais credibilidade; troque se combinar com a sua marca.` });
  else tips.push({ level: "ok", text: "Não encontrei expressões informais comuns." });

  // repetição: mesma palavra duas vezes na mesma frase e palavras muito repetidas no livro
  const near: Map<string, number> = new Map();
  for (const s of sents) {
    const seen = new Map<string, number>();
    for (const t of tokens(s)) if (t.surface.length >= 5) seen.set(t.stem, (seen.get(t.stem) || 0) + 1);
    for (const [k2, c] of seen) if (c >= 2) near.set(k2, (near.get(k2) || 0) + 1);
  }
  const an = analyze([joined]);
  const freq = new Map<string, number>();
  for (const t of tokens(joined)) if (t.surface.length >= 5) freq.set(t.stem, (freq.get(t.stem) || 0) + 1);
  const total = countWords(joined) || 1;
  const heavy = [...freq.entries()].filter(([, c]) => c >= 8 && (c / total) * 1000 > 6).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([s, c]) => `“${an.surface.get(s) || s}” (${c}x)`);
  const sameSentence = [...near.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s]) => `“${an.surface.get(s) || s}”`);
  if (sameSentence.length) tips.push({ level: "atencao", text: `Palavras repetidas na mesma frase: ${sameSentence.join(", ")}. Troque uma delas por outra palavra ou corte a repetição.` });
  if (heavy.length) tips.push({ level: "dica", text: `Palavras muito frequentes no livro: ${heavy.join(", ")}. Se não forem o tema central, varie com sinônimos.` });
  if (!sameSentence.length && !heavy.length) tips.push({ level: "ok", text: "Não vi repetição de palavras que atrapalhe." });

  // restos de roteiro
  const rest = (joined.match(/\b(?:fala pessoal|fala galera|inscreva-se|deixe seu like|link na descrição|sino de notificação)\b/gi) || []).length;
  if (rest) tips.push({ level: "atencao", text: `Encontrei ${rest} ${rest === 1 ? "trecho" : "trechos"} de roteiro de vídeo (como “link na descrição” ou pedido de inscrição). Em livro eles soam estranhos: reescreva ou apague.` });

  // peças que faltam
  const falta: string[] = [];
  if (!m.title.trim()) falta.push("o título do livro");
  if (!m.author.trim()) falta.push("o nome do autor");
  if (!m.promise.trim()) falta.push("a promessa do livro (o que o leitor ganha)");
  if (!m.audience.trim()) falta.push("para quem o livro é");
  if (!m.about.trim()) falta.push("o “Sobre o autor”");
  if (!m.cta.trim()) falta.push("a chamada final (o próximo passo do leitor)");
  if (falta.length) tips.push({ level: "dica", text: `Ainda falta preencher: ${falta.join(", ")}. Um livro com promessa clara e chamada final vende e se divulga melhor.` });
  else tips.push({ level: "ok", text: "Título, autor, promessa, público, sobre o autor e chamada final estão preenchidos." });

  if (itemCount < 3) tips.push({ level: "dica", text: "Com menos de 3 conteúdos o livro fica muito curto. Clique em “Mandar para o meu e-book” em mais textos." });
  return tips;
}

// ---------------- pronto para publicar ----------------

const sentence = (t: string) => { const x = t.trim().replace(/[.!?]+$/, ""); return x ? x[0].toUpperCase() + x.slice(1) + "." : ""; };

// Texto curto de apresentação do livro (para o campo de descrição do cadastro em lojas e plataformas)
export function storeDescription(book: Book): string {
  const m = book.meta;
  const parts: string[] = [];
  if (m.promise.trim()) parts.push(sentence(m.promise));
  else if (m.subtitle.trim()) parts.push(sentence(m.subtitle));
  if (m.audience.trim()) parts.push(`Para quem é: ${m.audience.trim().replace(/[.!?]+$/, "")}.`);
  const chapters = book.sections.filter((s) => s.kind === "chapter").map((s) => "• " + s.title.replace(/^Capítulo \d+:\s*/, ""));
  if (chapters.length) parts.push(`O que você vai encontrar:\n${chapters.join("\n")}`);
  if (m.cta.trim()) parts.push(m.cta.trim());
  return parts.join("\n\n");
}

export type Check = { ok: boolean; text: string };

// Conferência final antes de subir o arquivo. `attention` = quantos avisos importantes o mentor ainda mostra.
export function publishChecks(book: Book, items: number, attention: number): Check[] {
  const m = book.meta;
  const w = bookWords(book);
  return [
    { ok: m.title.trim().length > 0, text: "Título do livro preenchido" },
    { ok: m.author.trim().length > 0, text: "Nome do autor preenchido" },
    { ok: m.promise.trim().length > 0 || m.subtitle.trim().length > 0, text: "Promessa ou subtítulo (vira a descrição na loja)" },
    { ok: m.audience.trim().length > 0, text: "Público do livro definido" },
    { ok: m.about.trim().length > 0, text: "“Sobre o autor” escrito" },
    { ok: m.cta.trim().length > 0, text: "Chamada final preenchida (o próximo passo do leitor)" },
    { ok: items >= 3 && w >= 1500, text: "Conteúdo suficiente (pelo menos 3 textos e 1.500 palavras)" },
    { ok: attention === 0, text: "Sem avisos importantes no mentor de escrita" },
  ];
}

// Ficha para copiar para o cadastro do livro em qualquer loja ou plataforma. Não cita nenhum site.
export function bookSheet(book: Book, keywords: string[], checks: Check[]): string {
  const m = book.meta;
  const w = bookWords(book);
  const pages = Math.max(1, Math.round(w / 230));
  return [
    "FICHA DO LIVRO",
    "Copie estes dados para o cadastro do livro na loja ou plataforma que você escolher.",
    "",
    `Título: ${m.title.trim() || "(preencher)"}`,
    `Subtítulo: ${m.subtitle.trim() || "(sem subtítulo)"}`,
    `Autor: ${m.author.trim() || "(preencher)"}`,
    "Idioma: Português (Brasil)",
    `Tamanho: ${w.toLocaleString("pt-BR")} palavras, cerca de ${pages} páginas`,
    `Direitos: © ${book.year}${m.author.trim() ? " " + m.author.trim() : ""}. Todos os direitos reservados.`,
    "",
    "DESCRIÇÃO (cole no campo de descrição)",
    storeDescription(book) || "(preencha a promessa, o público e a chamada final)",
    "",
    "PALAVRAS-CHAVE SUGERIDAS",
    keywords.length ? keywords.join(", ") : "(mande mais textos para o e-book e o Sauim sugere)",
    "",
    "ARQUIVOS DESTE PACOTE",
    "- o livro em EPUB (com a capa dentro): é o arquivo que você envia",
    "- a capa em PNG, 1600 x 2560 px",
    "- o livro em Word (.docx), para revisar",
    "",
    "ANTES DE ENVIAR",
    ...checks.map((c) => `[${c.ok ? "x" : " "}] ${c.text}`),
    "[ ] Abri o EPUB em um leitor de e-book e li o começo, o sumário e o fim",
    "[ ] Revisei a ortografia e o texto inteiro",
    "[ ] Tenho o direito de publicar todo o conteúdo (textos meus ou com autorização)",
    "[ ] Defini preço, categoria e, se desejar, ISBN",
    "",
    "Gerado pelo Sauim (www.sauim.com.br)",
  ].join("\n");
}
