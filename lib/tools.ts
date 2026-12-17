// Lista das ferramentas extras. Para adicionar uma nova: crie o componente em
// components/tools, registre em components/tools/ToolView.tsx e inclua aqui.
//
// Como as palavras foram escolhidas:
// - nomes que a pessoa já digitaria no Google ("gerador de capítulos", "contador de título")
// - frases curtas, com verbo no começo e sem jargão (cole, veja, baixe, confira)
// - só promessas que o site cumpre de verdade (grátis, sem cadastro, nada sai do aparelho)

import { MINHA_VOZ_ATIVA } from "./flags";

export type GroupId = "ideias" | "roteiro" | "publicar" | "imagem" | "planejar" | "livro" | "destravar";

export type ToolInfo = {
  slug: string; // o endereço da página: não mude depois de publicar
  title: string;
  short: string; // frase curta do cartão
  intro: string; // frase no topo da página da ferramenta
  group: GroupId;
  start?: boolean; // "Bom para começar"
  beta?: boolean; // em teste: mostra o convite "ajude a aperfeiçoar" no pé da página
  badges?: string[]; // etiquetas curtas do cartão de destaque (só para ferramentas main)
  free?: boolean; // grátis para todos (sem a trava do plano Criador). Para voltar ao plano Criador, apague esta marca da ferramenta.
  main?: boolean; // ferramenta principal, em destaque como o Texto em áudio (não entra na lista de extras)
};

export const GROUPS: { id: GroupId; title: string; hint: string }[] = [
  { id: "destravar", title: "Destravar", hint: "Quando o medo ou a dúvida seguram o vídeo, comece por aqui." },
  { id: "ideias", title: "Ideias para o próximo vídeo", hint: "Quando faltar assunto, comece por aqui." },
  { id: "roteiro", title: "Do roteiro ao áudio", hint: "Prepare o texto e deixe o som limpo." },
  { id: "publicar", title: "Antes de publicar", hint: "Título, capítulos, legendas e uma última conferência." },
  { id: "livro", title: "Do texto ao livro", hint: "Guarde o que você escreve e transforme em e-book." },
  { id: "imagem", title: "Miniaturas e imagens", hint: "No tamanho certo, sem abrir programa nenhum." },
  { id: "planejar", title: "Planejamento", hint: "Organize a semana e faça as contas." },
];

const ALL_TOOLS: ToolInfo[] = [
  { slug: "destravar", group: "destravar", start: true, free: true, title: "Destravar", short: "Travou na hora de gravar? Em 5 etapas curtas, você sai com um primeiro passo de 60 segundos.", intro: "Escreva o pensamento que está segurando o seu vídeo. O Sauim guia você em 5 etapas curtas e termina com um primeiro passo pequeno o bastante para fazer agora. Não é terapia: é um empurrão para começar. Tudo fica só no seu aparelho." },
  { slug: "banco-de-ideias", group: "ideias", start: true, title: "Banco de ideias", short: "Toda ideia de vídeo fica à mão, no instante em que aparece.", intro: "Escreva a ideia em uma linha e pronto: ela fica aqui, com etiqueta, até você decidir qual vira vídeo. Depois é só enviar a escolhida para o painel ou para o calendário." },
  { slug: "ideias-de-video", free: true, group: "ideias", start: true, title: "Ideias de vídeo por assunto", short: "Escolha um assunto e receba ideias de vídeo prontas, com título e começo.", intro: "Clique em um dos 9 assuntos. O Sauim mostra ideias de vídeo com título de exemplo e uma sugestão de como começar." },
  { slug: "gerador-de-titulos", free: true, group: "ideias", start: true, title: "Gerador de títulos", short: "Responda 3 perguntas e receba títulos prontos, por tipo.", intro: "Responda 3 perguntas rápidas e receba títulos de vários tipos: curiosidade, lista, passo a passo, alerta e mais. Edite e copie os que gostar; os favoritos ficam salvos." },
  { slug: "limpador-de-roteiro", group: "roteiro", start: true, title: "Limpador de roteiro para falar", short: "Cole o roteiro e ele fica pronto para ser falado.", intro: "Cole o roteiro. O Sauim arruma números, abreviações e símbolos para soarem naturais na voz e mostra o que ainda fica difícil de ouvir." },
  { slug: "teleprompter", group: "roteiro", title: "Teleprompter", short: "O roteiro rola na tela e você só lê, olhando para a câmera.", intro: "Cole o roteiro e comece. Ele rola na tela na velocidade e no tamanho de letra que você escolher, e você lê olhando para a câmera." },
  { slug: "playbooks", group: "roteiro", start: true, title: "Playbooks de vídeo", short: "Escolha uma estrutura pronta e receba o roteiro em blocos.", intro: "Escolha uma estrutura que os canais usam, complete as lacunas e receba o roteiro já dividido em blocos." },
  { slug: "validador-de-gancho", group: "roteiro", start: true, title: "Validador de gancho", short: "Veja em segundos se o começo do vídeo prende, com nota de 0 a 100.", intro: "Marque o que o começo do vídeo faz e receba uma nota de 0 a 100, com o que falta para prender a atenção nos primeiros segundos." },
  { slug: "roteiro-em-blocos", group: "roteiro", start: true, title: "Roteiro em blocos com tempo", short: "Gancho, contexto, corpo, clímax e chamada final, com o tempo de cada parte já calculado.", intro: "Escreva cada parte do roteiro e veja na hora quanto tempo ela dura falada." },
  { slug: "tempo-de-fala", group: "roteiro", title: "Calculadora de tempo de fala", short: "Cole o roteiro e descubra quanto tempo ele dura falado.", intro: "Cole o roteiro e veja a duração do vídeo antes de gravar." },
  { slug: "dividir-texto", group: "roteiro", title: "Divisor de texto", short: "Um texto longo vira blocos prontos, sem frases cortadas.", intro: "Cole o texto longo e copie os blocos, um de cada vez. As frases nunca ficam cortadas ao meio." },
  { slug: "juntar-audios", group: "roteiro", title: "Juntar áudios e músicas", short: "Vários áudios viram um arquivo só, na ordem que você quiser.", intro: "Adicione os arquivos, ajuste a ordem e baixe tudo em um áudio só. Os arquivos não saem do seu aparelho." },
  { slug: "roteiro-em-4-batidas", group: "roteiro", start: true, title: "Roteiro em 4 batidas", short: "Veja se o roteiro tem gancho, conflito, virada e resolução, e quanto tempo cada parte ocupa.", intro: "Cole o roteiro e veja se as 4 batidas estão lá, com o tempo de cada uma e o que ajustar. Nada sai do seu aparelho." },
  { slug: "ajuste-de-volume", group: "roteiro", title: "Ajuste de volume para o YouTube", short: "Deixe o áudio no volume certo para o YouTube, sem medir nada.", intro: "Escolha o áudio. O Sauim mede o volume real (em LUFS), ajusta para o padrão do YouTube, protege contra picos e entrega uma versão pronta para baixar. O áudio não sai do seu aparelho." },
  { slug: "audiolivro-em-lote", group: "roteiro", beta: true, title: "Audiolivro e podcast em lote", short: "Cole o livro e receba cada capítulo em áudio, numerado, em um zip.", intro: "Cole o livro, o curso ou a série de episódios. O Sauim separa os capítulos, gera cada um e entrega tudo numerado em um zip. A voz roda no seu aparelho." },
  { slug: "extrair-e-cortar-audio", group: "roteiro", beta: true, title: "Extrair e cortar áudio de vídeo", short: "Tire o áudio de um vídeo e baixe só o trecho que você quer.", intro: "Escolha um vídeo ou áudio, marque o começo e o fim e baixe só o trecho, em MP3 ou WAV. Tudo acontece no seu aparelho." },
  { slug: "video-narrado", group: "roteiro", beta: true, title: "Vídeo narrado com legenda", short: "Narração e texto viram um vídeo com legenda, pronto para Shorts ou YouTube.", intro: "Escolha o áudio, cole o texto e receba um vídeo com fundo, legenda e barra de progresso. Ideal para canais sem rosto e para Shorts. Tudo no seu aparelho." },
  { slug: "minha-voz-beta", group: "roteiro", beta: true, title: "Minha voz (beta)", short: "Grave 10 segundos e a sua voz lê os seus textos. Em teste, só no computador.", intro: "Recurso em teste: grave 10 segundos da sua voz e receba áudios lidos por ela, sem enviar nada a servidor. Por enquanto, use só no computador (Chrome ou Edge)." },
  { slug: "remover-silencio", group: "roteiro", title: "Removedor de silêncio de áudio", short: "Corte as pausas longas da gravação sem editar nada.", intro: "Envie a gravação e os silêncios longos são cortados para você. O arquivo não sai do seu aparelho." },

  { slug: "titulo-e-descricao", group: "publicar", start: true, title: "Contador de título e descrição", short: "Veja se o título cabe e como ele vai aparecer.", intro: "Escreva o título e a descrição e veja na hora se cabem, antes de publicar." },
  { slug: "testador-de-titulos", group: "publicar", start: true, title: "Testador de títulos", short: "Receba uma nota de 0 a 100 para até 5 títulos e veja o que melhorar.", intro: "Digite as opções de título. O Sauim dá uma nota por regras de forma e mostra o que ajustar." },
  { slug: "descricao-do-roteiro", group: "publicar", start: true, title: "Descrição do roteiro", short: "Do roteiro à descrição do vídeo, pronta para copiar, com uma frase de abertura forte.", intro: "Cole o roteiro e receba três descrições com a frase de abertura no topo. Escolha o tamanho, até 5.000 caracteres, e copie." },
  { slug: "gerador-de-descricao", group: "publicar", start: true, title: "Gerador de descrição", short: "Preencha 3 campos e receba a descrição completa do vídeo.", intro: "Preencha o resumo, os capítulos e os links. A descrição sai montada na ordem certa, pronta para copiar." },
  { slug: "hashtags-e-tags", group: "publicar", start: true, title: "Gerador de hashtags e tags", short: "Digite as palavras-chave e receba hashtags e tags prontas.", intro: "Digite as palavras-chave do vídeo e copie as hashtags e as tags prontas." },
  { slug: "capitulos", group: "publicar", start: true, title: "Gerador de capítulos para YouTube", short: "Escreva os horários e veja na hora se o YouTube vai aceitar os capítulos.", intro: "Escreva os horários e os títulos. O Sauim confere se está no formato certo." },
  { slug: "conversor-de-legenda", group: "publicar", title: "Conversor de legenda", short: "Troque .srt por .vtt ou texto puro e acerte o atraso em um passo.", intro: "Envie uma legenda, escolha o formato e baixe pronta. Dá para atrasar ou adiantar tudo." },
  { slug: "planejador-de-cortes", free: true, group: "publicar", start: true, title: "Planejador de Cortes por Link", short: "Cole o link, marque início e fim no player e receba a lista pronta.", intro: "Cole o link do YouTube, assista no player oficial e marque início e fim de cada corte. O Sauim monta a lista com tempos, duração e links, sem baixar o vídeo." },
  { slug: "links-com-tempo", group: "publicar", title: "Links com tempo", short: "Links que abrem o vídeo no minuto exato, prontos para copiar.", intro: "Cole o endereço do vídeo e os horários. Receba os links prontos para a descrição ou para responder comentários." },
  { slug: "legendas-srt", group: "publicar", title: "Gerador de legendas (.srt)", short: "O roteiro vira um arquivo de legenda, pronto para colocar no vídeo.", intro: "Cole o roteiro e baixe a legenda em .srt para colocar no vídeo." },
  { slug: "checklist-de-publicacao", free: true, group: "publicar", start: true, title: "Checklist de lançamento", short: "Marque o que já fez e veja o seu nível subir antes de publicar.", intro: "Marque o que já fez e veja o seu nível subir. Suas marcações ficam salvas neste aparelho." },

  { slug: "meu-ebook", group: "livro", beta: true, main: true, badges: ["EPUB e Word", "Capa incluída"], title: "Meu e-book", short: "Os seus textos viram um e-book pronto para publicar. O Sauim organiza tudo sozinho.", intro: "Clique em “Mandar para o meu e-book” nos textos do Texto em áudio e das descrições de vídeo. A cada 10 textos, o Sauim organiza os capítulos sozinho e entrega o e-book pronto para publicar, com capa e ficha do livro. Sem inteligência artificial e sem enviar nada." },
  { slug: "auditoria-do-canal", group: "imagem", title: "Auditoria da página do canal", short: "Marque o que já está pronto e receba os 3 próximos ajustes.", intro: "Confira a página do seu canal, item por item." },
  { slug: "organizador-de-playlists", group: "imagem", title: "Organizador de playlists", short: "Cole os títulos e veja quais vídeos combinam.", intro: "Receba uma sugestão de playlists e veja os vídeos sem grupo." },
  { slug: "qr-code-do-canal", group: "imagem", title: "QR code do canal", short: "O QR code do seu canal ou vídeo, pronto em PNG ou SVG.", intro: "Cole o endereço e baixe um QR code que leva direto ao canal, até pedindo a inscrição." },
  { slug: "redimensionar-imagem", group: "imagem", start: true, title: "Redimensionador de imagem", short: "A imagem no tamanho certo da miniatura, do banner ou da foto.", intro: "Envie uma imagem, escolha o tamanho e baixe pronta." },
  { slug: "miniatura", group: "imagem", start: true, title: "Gerar minha thumbnail", short: "Escolha um modelo, escreva o título e receba a miniatura pronta, em 1280×720.", intro: "Escolha um modelo e um fundo, escreva o título, a headline e o nome do canal, e baixe a miniatura no tamanho do YouTube." },

  { slug: "simulador-de-ctr", group: "imagem", start: true, title: "Simulador de miniatura e título", short: "Veja como miniatura e título vão aparecer no YouTube, no computador e no celular.", intro: "Envie a miniatura, digite até 3 títulos e compare como eles aparecem antes de publicar." },
  { slug: "trilha-dos-100", group: "planejar", title: "Trilha dos 100 vídeos", short: "Cada vídeo publicado vira um selo na sua trilha, com metas de 10 em 10.", intro: "Clique a cada vídeo que sai e veja a trilha crescer, de 1 a 100. O Sauim comemora a cada 5 e pede uma meta simples para cada bloco de 10. O que conta é publicar e aprender, não os números. Tudo fica só no seu aparelho." },
  { slug: "diario-do-video", group: "planejar", title: "Diário do vídeo", short: "Depois de publicar, responda 3 perguntas em 1 minuto. Com 10 registros, veja o que se repete.", intro: "Depois de publicar, responda 3 perguntas rápidas: o que funcionou, o que você faria diferente e o que vai testar. Com 10 registros, o Sauim mostra o que mais se repete no que você escreveu. Tudo fica só no seu aparelho." },
  { slug: "saiu-um", group: "planejar", start: true, title: "Saiu um!", short: "Um botão para cada vídeo que sai: o Sauim conta a sua sequência de semanas.", intro: "Um botão simples para cada vídeo que sai. O Sauim mostra o total, o mês, a semana e a sua sequência. Os dados ficam no seu aparelho." },
  { slug: "plano-da-semana", group: "planejar", start: true, title: "Plano da semana", short: "Escolha os dias de publicar e receba a lista de tarefas de cada vídeo.", intro: "Marque os dias em que sai um vídeo e receba a lista de tarefas da semana, com um atalho para a ferramenta de cada etapa." },
  { slug: "painel-do-video", group: "planejar", start: true, title: "Painel do vídeo", short: "Cada vídeo anda da ideia à revisão, etapa por etapa.", intro: "Cada vídeo segue as mesmas 8 etapas, do jeito que os canais grandes trabalham. Crie um vídeo e siga o passo a passo." },
  { slug: "revisao-do-video", group: "planejar", start: true, title: "Revisão do vídeo", short: "Digite os números do YouTube Studio e saiba o que ajustar no próximo vídeo.", intro: "Coloque os números do vídeo depois de uma semana. O Sauim mostra se o problema está no título e na miniatura ou no conteúdo." },
  { slug: "planejador-de-serie", group: "planejar", start: true, title: "Planejador de série", short: "Um tema vira uma série de episódios, com datas.", intro: "Escolha um tema e quantos episódios quer. Receba a grade pronta, com título, gancho e datas, e envie para o painel e para o calendário." },
  { slug: "desafio-30-dias", group: "planejar", start: true, title: "Desafio de 30 dias", short: "Uma missão por dia e, no fim, quatro vídeos publicados.", intro: "Siga uma missão por dia e chegue ao fim com 4 vídeos publicados. Marque o que concluiu e ganhe selos." },
  { slug: "calculadora-de-frequencia", group: "planejar", title: "Calculadora de frequência", short: "Descubra quantos vídeos cabem por semana e quando você chega à sua meta.", intro: "Informe o seu tempo e a sua meta de inscritos e veja o ritmo possível e a data estimada." },
  { slug: "dna-de-marca", group: "planejar", title: "Construtor de DNA de marca", short: "7 perguntas e você leva o resumo da identidade do seu canal.", intro: "Responda 7 perguntas guiadas e leve para casa o resumo da identidade do seu canal." },
  { slug: "calendario", group: "planejar", title: "Calendário de conteúdo", short: "O mês inteiro à vista: toque em um dia e escreva o que publicar.", intro: "Clique em um dia e escreva a ideia. Tudo fica salvo neste aparelho." },
  { slug: "calculadora-de-ganhos", group: "planejar", title: "Calculadora de ganhos do YouTube", short: "Descubra quanto um canal pode render por mês.", intro: "Informe as visualizações e o valor por mil e veja uma estimativa." },
  { slug: "diagnostico-do-canal", group: "planejar", title: "Diagnóstico do canal", short: "Responda 3 perguntas e receba 3 hipóteses e 1 experimento.", intro: "Descubra o que investigar quando o canal não cresce." },
  { slug: "retencao-do-video", group: "planejar", title: "Retenção: onde perdi gente", short: "Digite pontos do gráfico e veja a maior queda.", intro: "Ache o trecho para rever no seu vídeo." },
  { slug: "velocidade-de-lancamento", group: "planejar", title: "Velocidade de lançamento", short: "Compare as primeiras 24 horas dos seus vídeos.", intro: "Views em 24 horas em relação aos inscritos, na sua própria evolução." },
  { slug: "calculadora-de-inscritos", group: "planejar", title: "Calculadora de inscritos", short: "Veja a sua taxa de inscritos e quantas views faltam para a meta.", intro: "Digite views e inscritos e compare com o seu próprio histórico." },
  { slug: "flashcards-do-youtube", group: "planejar", start: true, title: "Flashcards do YouTube", short: "Escolha um baralho, toque no cartão e veja a resposta. Do básico ao ninja.", intro: "Escolha um baralho e toque no cartão para ver a resposta. Cada baralho vai do básico ao ninja, em 4 níveis, e o Sauim marca o que você já sabe e mostra o que falta. Tudo fica só no seu aparelho." },
  { slug: "chamada-final", group: "roteiro", title: "Chamada final", short: "Termine o vídeo pedindo uma coisa só.", intro: "Cole o final do roteiro, veja quantas chamadas há e escolha uma." },
];

// ferramentas desligadas por chave (lib/flags.ts) saem da lista, e os contadores do site descem sozinhos
export const TOOLS: ToolInfo[] = ALL_TOOLS.filter((t) => MINHA_VOZ_ATIVA || t.slug !== "minha-voz-beta");
export const MAIN_TOOLS = TOOLS.filter((t) => t.main);
export const EXTRA_TOOLS = TOOLS.filter((t) => !t.main);
export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
