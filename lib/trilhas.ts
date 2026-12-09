// As 4 portas da home e as trilhas guiadas (3 a 5 passos cada). Só usa ferramentas que já existem em lib/tools.ts.
// "audio" é o Texto em áudio, que fica na própria home (#texto-audio) e é grátis; as ferramentas com `free: true` em lib/tools.ts também; as demais fazem parte do plano Criador.
// Regras (PADROES.md): o texto começa pelo que a pessoa RECEBE; no máximo 5 opções por tela; um caminho recomendado em destaque.
import { getTool } from "./tools";

export type Passo = { titulo: string; texto: string; slug: string; extra?: string };
export type Trilha = {
  id: string;            // endereço: /comecar/<id>
  porta: string;         // texto do cartão da home (linguagem de dor)
  resumo: string;        // uma frase no cartão da home
  titulo: string;        // título da trilha
  subtitulo: string;
  recomendada?: boolean; // caminho recomendado para quem chega sem saber por onde ir
  passos: Passo[];
};

export const TRILHAS: Trilha[] = [
  {
    id: "primeiro-video",
    recomendada: true,
    porta: "Quero gravar meu primeiro vídeo",
    resumo: "Receba um caminho de 4 passos, da ideia à publicação. Não precisa ser perfeito.",
    titulo: "Seu primeiro vídeo em 4 passos.",
    subtitulo: "Não precisa ser perfeito. Precisa ser publicado.",
    passos: [
      { titulo: "Escolha a ideia", texto: "Receba ideias de vídeo prontas, com título e começo.", slug: "ideias-de-video", extra: "banco-de-ideias" },
      { titulo: "Dê um título que faz clicar", texto: "Responda 3 perguntas e receba títulos prontos.", slug: "gerador-de-titulos", extra: "validador-de-gancho" },
      { titulo: "Dê voz ao roteiro", texto: "Cole o texto e baixe a narração em MP3, grátis.", slug: "audio", extra: "teleprompter" },
      { titulo: "Publique com tranquilidade", texto: "Siga a lista e veja o seu nível subir antes de publicar.", slug: "checklist-de-publicacao", extra: "gerador-de-descricao" },
    ],
  },
  {
    id: "canal-nao-cresce",
    porta: "Meu canal não cresce e eu não sei por quê",
    resumo: "Descubra o que ajustar no título, na miniatura e no ritmo de publicação.",
    titulo: "Descubra o que está segurando o seu canal.",
    subtitulo: "Um passo de cada vez, do título ao ritmo.",
    passos: [
      { titulo: "Responda 3 perguntas", texto: "Receba 3 hipóteses e 1 experimento para o seu canal.", slug: "diagnostico-do-canal" },
      { titulo: "Teste o seu título", texto: "Receba uma nota de 0 a 100 para até 5 títulos e veja o que melhorar.", slug: "testador-de-titulos", extra: "gerador-de-titulos" },
      { titulo: "Veja a miniatura no tamanho real", texto: "Veja como miniatura e título aparecem no feed do YouTube.", slug: "simulador-de-ctr", extra: "miniatura" },
      { titulo: "Entenda o que os números pedem", texto: "Digite os números do YouTube Studio e saiba o que ajustar no próximo vídeo.", slug: "revisao-do-video" },
      { titulo: "Mantenha o ritmo", texto: "Escolha os dias de publicar e receba a lista de tarefas de cada vídeo.", slug: "plano-da-semana", extra: "saiu-um" },
    ],
  },
  {
    id: "travo-na-hora",
    porta: "Eu travo na hora de publicar",
    resumo: "Receba um primeiro passo pequeno e um roteiro que você só precisa ler.",
    titulo: "Destrave o seu primeiro passo.",
    subtitulo: "Pequeno o bastante para fazer hoje.",
    passos: [
      { titulo: "Destrave o primeiro passo", texto: "Escreva o que está te segurando e receba um passo de 60 segundos, em 5 etapas curtas.", slug: "destravar", extra: "ideias-de-video" },
      { titulo: "Ouça antes de gravar", texto: "Cole o texto e ouça como ele soa, sem aparecer e sem gravar nada.", slug: "audio" },
      { titulo: "Leia, sem decorar", texto: "O roteiro rola na tela e você só lê, olhando para a câmera.", slug: "teleprompter", extra: "roteiro-em-4-batidas" },
      { titulo: "Publique sem esperar o perfeito", texto: "Siga a lista curta e publique com segurança.", slug: "checklist-de-publicacao" },
    ],
  },
  {
    id: "ja-gravo",
    porta: "Já gravo, quero melhorar meus resultados",
    resumo: "Veja o que ajustar no próximo vídeo e deixe o canal em ritmo.",
    titulo: "Melhore o seu próximo vídeo.",
    subtitulo: "Do número que você vê ao ajuste que você faz.",
    passos: [
      { titulo: "Veja o que os números pedem", texto: "Digite os números do YouTube Studio e receba o que ajustar.", slug: "revisao-do-video" },
      { titulo: "Acompanhe cada vídeo", texto: "Veja cada vídeo andar da ideia à revisão, etapa por etapa.", slug: "painel-do-video", extra: "diario-do-video" },
      { titulo: "Facilite a vida de quem assiste", texto: "Receba capítulos que o YouTube aceita e a legenda do vídeo.", slug: "capitulos", extra: "legendas-srt" },
      { titulo: "Deixe o volume certo", texto: "Deixe o áudio no volume certo para o YouTube, sem medir nada.", slug: "ajuste-de-volume" },
    ],
  },
];

export const getTrilha = (id: string) => TRILHAS.find((t) => t.id === id);

// Endereço, título e se é grátis, para um passo. "audio" = Texto em áudio na home.
export function resolvePasso(slug: string): { href: string; title: string; free: boolean } | null {
  if (slug === "audio") return { href: "/#texto-audio", title: "Texto em áudio", free: true };
  const t = getTool(slug);
  return t ? { href: `/ferramentas/${t.slug}`, title: t.title, free: t.free === true } : null;
}
