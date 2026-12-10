// "Novidades" da home: no máximo 3 itens, os mais recentes primeiro. Só entra o que já está no ar de verdade.
// Para divulgar algo novo, acrescente uma linha em NOVIDADES (com a data em AAAA-MM-DD); a home mostra só as 3 mais novas.
import { TOTAL_PAGINAS } from "./colorir";
import { getTool } from "./tools";
import { BARALHOS, TOTAL_CARTOES } from "./flashcards";

export type Novidade = { id: string; data: string; tipo: string; titulo: string; texto: string; href: string; botao: string };

const todas: (Novidade | null)[] = [
  getTool("flashcards-do-youtube")
    ? { id: "flashcards-do-youtube", data: "2026-12-10", tipo: "Ferramenta nova", titulo: "Flashcards do YouTube", texto: `${BARALHOS.length} baralhos e ${TOTAL_CARTOES} cartões, do básico ao ninja. Toque no cartão e veja a resposta.`, href: "/ferramentas/flashcards-do-youtube", botao: "Abrir os flashcards" }
    : null,
  getTool("trilha-dos-100") && getTool("diario-do-video")
    ? { id: "trilha-e-diario", data: "2026-12-09", tipo: "Ferramentas novas", titulo: "Trilha dos 100 vídeos e Diário do vídeo", texto: "Veja a sua trilha crescer a cada vídeo publicado e, depois de cada um, responda 3 perguntas em 1 minuto.", href: "/ferramentas/trilha-dos-100", botao: "Abrir a trilha" }
    : null,
  // Aparece só enquanto a ferramenta existir em lib/tools.ts.
  getTool("destravar")
    ? { id: "destravar", data: "2026-12-09", tipo: "Ferramenta nova", titulo: "Destravar", texto: "Travou antes de gravar? Receba um primeiro passo de 60 segundos, em 5 etapas curtas. Grátis.", href: "/ferramentas/destravar", botao: "Abrir o Destravar" }
    : null,
  { id: "texto-para-a-voz", data: "2026-12-09", tipo: "Melhoria", titulo: "Texto arrumado para a voz", texto: "O Texto em áudio agora lê números, valores em reais e abreviações do jeito que se fala. Você vê como a voz vai ler antes de gerar.", href: "/#texto-audio", botao: "Experimentar" },
  { id: "colorir", data: "2026-11-28", tipo: "Grátis para imprimir", titulo: `Livro de colorir com ${TOTAL_PAGINAS} páginas`, texto: "Desenhos do Sauim em preto e branco, prontos para imprimir e colorir.", href: "/colorir", botao: "Ver o livro" },
];

export const MAX_NOVIDADES = 3;
export const NOVIDADES: Novidade[] = (todas.filter(Boolean) as Novidade[])
  .sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0))
  .slice(0, MAX_NOVIDADES);
