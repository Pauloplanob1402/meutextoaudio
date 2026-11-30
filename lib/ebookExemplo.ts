// 10 textos de demonstração do "Meu e-book" (botão "Ver um exemplo"). Ficam só na memória da tela: nunca são gravados
// junto com os textos reais da pessoa e não trazem nome de autor (o autor vem da conta de quem está logado ou do que ela digitar).
import type { EbookItem } from "./ebook";

const T: [string, string][] = [
  ["Como começar um canal no YouTube", "Para começar um canal no YouTube, escolha um assunto que você conheça bem. O canal precisa de um tema claro, de um nome simples e de uma rotina de publicação.\n\nA gente achava que o mais difícil seria gravar, mas o difícil é manter a constância."],
  ["Roteiro de vídeo em quatro partes", "Todo roteiro de vídeo precisa de gancho, contexto, conteúdo e chamada final. O gancho prende a atenção nos primeiros segundos do vídeo.\n\nEscreva o roteiro antes de gravar e leia em voz alta para ouvir o ritmo. [pausa 2s]"],
  ["Título que chama atenção", "Um bom título de vídeo promete um benefício claro e desperta curiosidade. Evite títulos longos demais.\n\nTeste três opções de título e escolha a que parece mais específica para o público do canal."],
  ["Miniatura e título trabalham juntos", "A miniatura do vídeo e o título formam uma dupla. A miniatura mostra a emoção e o título explica a promessa.\n\nUse poucas palavras na miniatura, rosto grande e contraste forte para a miniatura aparecer bem no celular."],
  ["Equipamento de áudio barato", "O áudio do vídeo importa mais que a imagem. Um microfone de lapela barato já melhora muito a gravação.\n\nGrave em lugar silencioso, longe de eco, com cortinas e tapete para absorver o som da sala."],
  ["Como reduzir o eco da gravação", "O eco da sala prejudica a gravação de áudio. Cubra as paredes com cobertores, grave perto do microfone e feche as janelas.\n\nDepois da gravação, use um removedor de ruído, mas lembre que o eco forte não some por completo."],
  ["Constância no calendário", "Publicar sempre no mesmo dia cria hábito no público. Monte um calendário editorial com uma semana de vídeos prontos.\n\nA constância vale mais que a perfeição de cada vídeo."],
  ["Como ganhar dinheiro com o canal", "O canal pode render com anúncios, patrocínios e produtos próprios. Comece pelos produtos próprios, como um e-book ou uma mentoria, porque eles dependem menos de números altos de visualizações."],
  ["Descrição do vídeo com palavras-chave", "A descrição do vídeo ajuda o YouTube a entender o assunto. Coloque a frase principal nas primeiras linhas, depois os capítulos e os links.\n\n00:00 Introdução\n01:20 Primeiro passo\n\nInscreva-se no canal e deixe seu like. https://exemplo.com.br #youtube #canal"],
  ["Perguntas frequentes dos iniciantes", "Todo iniciante pergunta se precisa de equipamento caro. A resposta é não: um celular com boa luz e bom áudio resolve.\n\nPergunte também ao público o que ele quer ver, porque as dúvidas viram vídeos."],
];

export const EXEMPLO: EbookItem[] = T.map(([title, text], i) => ({ id: `ex-${i + 1}`, title, text, source: "manual" as const, at: i + 1 }));
