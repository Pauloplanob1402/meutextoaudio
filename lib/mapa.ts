// O "Mapa do Sauim": as ferramentas em 5 categorias (nunca uma lista de 40).
// Os números vêm de lib/tools.ts. Nunca escreva à mão. Toda ferramenta cai em UMA categoria só:
// as de `RESULTADOS` vão para "Acompanhar resultados"; as demais seguem o grupo (`group`) de lib/tools.ts.
import { TOOLS, type ToolInfo, type GroupId } from "./tools";

export type CatMapaId = "ideias" | "roteiro" | "publicar" | "resultados" | "destravar";

export type CatMapa = { id: CatMapaId; titulo: string; texto: string; recomendada?: boolean };

export const CATEGORIAS_MAPA: CatMapa[] = [
  { id: "destravar", titulo: "Destravar", texto: "Travou antes de gravar? Receba um primeiro passo de 60 segundos.", recomendada: true },
  { id: "ideias", titulo: "Ideias e planejamento", texto: "Receba ideias de vídeo e um plano para a semana, sem começar do zero." },
  { id: "roteiro", titulo: "Roteiro e voz", texto: "Escreva o roteiro, ouça a narração e baixe o áudio pronto." },
  { id: "publicar", titulo: "Imagem e publicação", texto: "Receba título, miniatura, descrição e capítulos prontos para o YouTube." },
  { id: "resultados", titulo: "Acompanhar resultados", texto: "Veja o que os números pedem e o que ajustar no próximo vídeo." },
];

// ferramentas que acompanham o canal depois que o vídeo sai (em vez de seguir o grupo)
const RESULTADOS = new Set(["revisao-do-video", "painel-do-video", "saiu-um", "trilha-dos-100", "diario-do-video", "calculadora-de-ganhos", "calculadora-de-inscritos", "diagnostico-do-canal", "retencao-do-video", "velocidade-de-lancamento", "calculadora-de-frequencia"]);

const POR_GRUPO: Record<GroupId, CatMapaId> = {
  destravar: "destravar",
  ideias: "ideias",
  planejar: "ideias",
  roteiro: "roteiro",
  livro: "roteiro",
  publicar: "publicar",
  imagem: "publicar",
};

export const categoriaDe = (t: ToolInfo): CatMapaId => (RESULTADOS.has(t.slug) ? "resultados" : POR_GRUPO[t.group]);

// O Texto em áudio não está em lib/tools.ts (fica na home); entra no mapa como 1 ferramenta da categoria "Roteiro e voz".
export const AUDIO_ITEM = { slug: "audio", title: "Texto em áudio", short: "Cole o texto e baixe a narração em MP3 ou WAV, grátis.", href: "/#texto-audio", free: true as const };

export type ItemMapa = { slug: string; title: string; short: string; href: string; start?: boolean; free?: boolean; beta?: boolean };

export function itensDaCategoria(id: CatMapaId): ItemMapa[] {
  const itens: ItemMapa[] = TOOLS.filter((t) => categoriaDe(t) === id).map((t) => ({ slug: t.slug, title: t.title, short: t.short, href: `/ferramentas/${t.slug}`, start: t.start, free: t.free, beta: t.beta }));
  if (id === "roteiro") itens.unshift({ ...AUDIO_ITEM, start: true });
  // "Bom para começar" primeiro; depois a ordem de lib/tools.ts
  return [...itens.filter((i) => i.start), ...itens.filter((i) => !i.start)];
}
