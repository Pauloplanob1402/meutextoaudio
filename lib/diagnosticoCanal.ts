// Diagnóstico do canal (Porta 2): regras práticas do Sauim. São HIPÓTESES para testar, não um diagnóstico.
export type Mudou = "assunto" | "ritmo" | "formato" | "capa" | "nada";
export type Hipotese = { liga: Mudou; texto: string; conferir: string; teste: string; medir: string; slug: string };

const h = (liga: Mudou, texto: string, conferir: string, teste: string, medir: string, slug: string): Hipotese => ({ liga, texto, conferir, teste, medir, slug });
const assunto = h("assunto", "O assunto pode estar interessando a pouca gente do seu público.", "Compare os assuntos dos vídeos com mais e com menos views.", "Faça variações do assunto do seu vídeo que foi melhor.", "views e impressões", "ideias-de-video");
const ritmo = h("ritmo", "A falta de um ritmo pode estar atrapalhando o retorno do público.", "Veja os intervalos entre as últimas publicações.", "Escolha um dia que você consiga cumprir e publique nele.", "espectadores recorrentes", "plano-da-semana");
const titulo = h("capa", "O título pode não deixar claro o que a pessoa ganha.", "Leia o título como quem nunca viu o canal.", "Escreva títulos que digam o assunto e o ganho, mantendo o estilo da miniatura.", "taxa de cliques", "testador-de-titulos");
const mini = h("capa", "A miniatura pode estar difícil de entender em tamanho pequeno.", "Veja a miniatura no tamanho de celular, ao lado de outras.", "Use menos texto e mais contraste, mantendo o estilo do título.", "taxa de cliques", "simulador-de-ctr");
const gancho = h("formato", "O começo pode estar demorando a entregar o que o título promete.", "No gráfico de retenção, veja a queda nos primeiros 30 segundos.", "Comece direto pela promessa, sem apresentação longa.", "retenção no início", "validador-de-gancho");
const meio = h("formato", "O vídeo pode ter trechos que se alongam ou fogem do assunto.", "Procure no gráfico de retenção onde há quedas.", "Corte o que não ajuda a cumprir a promessa.", "duração média assistida", "roteiro-em-4-batidas");
const convite = h("nada", "Pode faltar um convite claro, ou ele se perde entre vários pedidos.", "Veja quantas coisas você pede no fim.", "Peça uma coisa só e diga para quê.", "inscritos por vídeo", "chamada-final");
const serie = h("assunto", "A pessoa pode gostar do vídeo e não ver motivo para voltar.", "Veja se os próximos assuntos têm ligação com este.", "Faça uma série curta e anuncie o próximo episódio.", "inscritos por vídeo", "planejador-de-serie");

export const SINTOMAS: { id: string; nome: string; hipoteses: Hipotese[] }[] = [
  { id: "mostra", nome: "O YouTube mostra pouco os vídeos", hipoteses: [assunto, ritmo, titulo] },
  { id: "clique", nome: "Aparecem, mas pouca gente clica", hipoteses: [titulo, mini, assunto] },
  { id: "saem", nome: "Clicam, mas saem cedo", hipoteses: [gancho, meio, titulo] },
  { id: "inscrevem", nome: "Assistem, mas não se inscrevem", hipoteses: [convite, serie, ritmo] },
  { id: "naosei", nome: "Não sei dizer", hipoteses: [titulo, gancho, assunto] },
];
export const MUDANCAS: [Mudou, string][] = [["assunto", "O assunto"], ["ritmo", "A frequência"], ["formato", "O formato ou a duração"], ["capa", "Título ou miniatura"], ["nada", "Nada que eu saiba"]];
// a hipótese ligada ao que mudou há pouco vem primeiro
export const ordenar = (lista: Hipotese[], mudou: Mudou) => [...lista].sort((a, b) => Number(b.liga === mudou) - Number(a.liga === mudou));
