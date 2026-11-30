// Gaveta do "Meu e-book": os textos que a pessoa manda para o livro (do Texto em áudio, das descrições de vídeo ou colados à mão).
// Fica só no navegador (localStorage); nada é enviado. Cada 10 conteúdos formam um "pacote" que dá um e-book.
export type EbookSource = "audio" | "descricao" | "manual";
export type EbookItem = { id: string; title: string; text: string; source: EbookSource; at: number };

export const EBOOK_KEY = "sauim-ebook-itens";
export const EBOOK_EVENT = "sauim-ebook"; // avisa as outras partes da página quando a gaveta muda
export const PACK = 10; // a cada 10 conteúdos, um e-book
export const MIN_ITEM_CHARS = 40; // abaixo disso não vira conteúdo de livro

export const SOURCE_LABEL: Record<EbookSource, string> = { audio: "Texto em áudio", descricao: "Descrição de vídeo", manual: "Colado à mão" };

export function loadItems(): EbookItem[] {
  try {
    const j = JSON.parse(localStorage.getItem(EBOOK_KEY) || "[]");
    return Array.isArray(j) ? j.filter((i) => i && typeof i.id === "string" && typeof i.text === "string") : [];
  } catch { return []; }
}

export function saveItems(items: EbookItem[]): boolean {
  try {
    localStorage.setItem(EBOOK_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(EBOOK_EVENT));
    return true;
  } catch { return false; } // sem espaço ou bloqueado
}

// Título provisório: a primeira frase curta do texto (a pessoa pode trocar depois)
export function guessTitle(text: string): string {
  const first = text.replace(/\[[^\]]*\]/g, " ").split(/\n+/).map((l) => l.trim()).find((l) => l.length > 0) || "Sem título";
  const sentence = first.split(/(?<=[.!?])\s+/)[0].replace(/[#*_>]+/g, "").trim();
  const cut = sentence.length > 70 ? sentence.slice(0, 67).replace(/\s+\S*$/, "") + "…" : sentence;
  return cut || "Sem título";
}

const norm = (t: string) => t.toLowerCase().replace(/\s+/g, " ").trim();

export type AddResult = { status: "ok" | "duplicado" | "curto" | "cheio"; total: number };

export function addItem(text: string, source: EbookSource, title?: string): AddResult {
  const items = loadItems();
  const clean = text.replace(/\r\n/g, "\n").trim();
  if (clean.length < MIN_ITEM_CHARS) return { status: "curto", total: items.length };
  if (items.some((i) => norm(i.text) === norm(clean))) return { status: "duplicado", total: items.length };
  const item: EbookItem = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: (title || guessTitle(clean)).trim(), text: clean, source, at: Date.now() };
  const next = [...items, item];
  return saveItems(next) ? { status: "ok", total: next.length } : { status: "cheio", total: items.length };
}

export const packOf = (index: number) => Math.floor(index / PACK); // 0 = primeiro pacote
export const toNextPack = (total: number) => (total % PACK === 0 && total > 0 ? 0 : PACK - (total % PACK));

// Frase de retorno depois de clicar em "Mandar para o meu e-book" (curta e animadora: a pessoa não precisa fazer mais nada)
export function savedMessage(r: AddResult): string {
  if (r.status === "curto") return "Esse texto é curto demais para entrar no livro. Experimente com um texto maior.";
  if (r.status === "duplicado") return "Esse texto já está no seu e-book.";
  if (r.status === "cheio") return "Não deu para adicionar: o espaço do navegador acabou. Baixe o e-book e apague textos antigos.";
  const falta = toNextPack(r.total);
  return falta === 0
    ? `Pronto! Você já tem ${r.total} textos: o Sauim já pode organizar o seu e-book.`
    : `Pronto, já está no seu e-book! Com ${PACK} textos, o Sauim organiza o livro para você (${r.total} de ${PACK}).`;
}
