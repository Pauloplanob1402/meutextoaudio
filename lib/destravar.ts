// Dados e regras da ferramenta "Destravar" (5 etapas: nomear, desmontar, provas, âncora, primeiro passo).
// Tudo roda no navegador. Nada daqui é enviado a servidor.
//
// Cuidados (IDEIAS.md, seção "Destravar"):
// - não é terapia e não deve parecer;
// - se um texto livre mostrar sinal sério de sofrimento, o fluxo PARA, acolhe, indica o CVV (188) e NÃO salva a frase;
// - o texto é acolhedor e verdadeiro: nada de frases duras ou absolutas.

export type CatId = "julgamento" | "perfeccionismo" | "ideia" | "comparacao" | "cansaco";

export type Cat = {
  id: CatId;
  nome: string;        // rótulo da opção
  acolhe: string;      // texto logo depois de nomear o pensamento
  alternativa: string; // frase alternativa sugerida (a pessoa edita)
  palavras: string[];  // palavras (sem acento) que ajudam a sugerir a categoria; a pessoa sempre confirma
};

export const CATS: Cat[] = [
  {
    id: "julgamento",
    nome: "Medo do que os outros vão pensar",
    acolhe: "Esse medo é comum em quem está prestes a publicar. Na maioria dos canais pequenos, o primeiro vídeo é visto por poucas pessoas, o que dá tempo para treinar com calma.",
    alternativa: "Algumas pessoas podem não gostar, e eu posso gravar mesmo assim, pensando em quem precisa ouvir.",
    palavras: ["julg", "vergonha", "critic", "riem", "rir", "zoar", "pensar de mim", "pensem", "opiniao", "amigos", "familia", "hater", "comentario ruim", "ridicul", "medo de aparecer", "aparecer"],
  },
  {
    id: "perfeccionismo",
    nome: "Perfeccionismo (não está bom o bastante)",
    acolhe: "Querer fazer bem feito é uma qualidade. Ela só atrapalha quando impede de começar. Um vídeo publicado ensina coisas que um vídeo na gaveta não ensina.",
    alternativa: "Meu vídeo pode ser bom o bastante para ser a primeira versão, e eu melhoro no próximo.",
    palavras: ["perfeit", "bom o bastante", "bom o suficiente", "nao esta bom", "nao ficou bom", "ruim", "feio", "amador", "qualidade", "refazer", "regravar", "gaguej", "erro"],
  },
  {
    id: "ideia",
    nome: "Falta de ideia ou de direção",
    acolhe: "Você não precisa de uma ideia brilhante. Uma ideia simples, explicada com clareza, já é um vídeo.",
    alternativa: "Eu não preciso da ideia perfeita: preciso de uma ideia simples que eu consiga explicar em um minuto.",
    palavras: ["ideia", "assunto", "tema", "nao sei o que", "nao sei sobre", "nicho", "do que falar", "o que falar", "direcao", "por onde", "sem rumo"],
  },
  {
    id: "comparacao",
    nome: "Comparação com outros canais",
    acolhe: "Quem você admira também teve um primeiro vídeo. Você vê o resultado de hoje, não o começo. A comparação mais justa é com o seu ponto de partida.",
    alternativa: "Eu estou no começo do meu caminho, e cada vídeo publicado me deixa um passo à frente de ontem.",
    palavras: ["compar", "outros canais", "melhores que", "melhor que", "ja tem", "mais inscritos", "mais views", "concorr", "todo mundo ja", "tarde demais", "saturad"],
  },
  {
    id: "cansaco",
    nome: "Cansaço ou falta de energia",
    acolhe: "Cansaço é um recado do corpo, e ele merece ser ouvido. Hoje você pode escolher entre descansar e dar só um passo bem pequeno.",
    alternativa: "Hoje eu posso fazer só o menor passo possível, e descansar também faz parte do meu canal.",
    palavras: ["cansad", "cansaco", "sem energia", "sem forca", "exaust", "esgotad", "sono", "sem vontade", "desanim", "sem tempo", "preguica"],
  },
];

export const getCat = (id: CatId | "") => CATS.find((c) => c.id === id);

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Sugere a categoria pela frase. É só uma sugestão: a pessoa confirma ou troca.
export function sugerirCategoria(frase: string): CatId | "" {
  const t = norm(frase);
  let best: CatId | "" = "";
  let score = 0;
  for (const c of CATS) {
    const n = c.palavras.filter((p) => t.includes(p)).length;
    if (n > score) { score = n; best = c.id; }
  }
  return best;
}

// Sinais sérios de sofrimento. Lista de propósito ampla: é melhor acolher sem necessidade do que deixar passar.
const SINAIS = [
  /\bnao quero (mais )?viver\b/, /\bnao (aguento|suporto) mais viver\b/, /\bnao vale (mais )?a pena viver\b/,
  /\b(quero|queria|penso em|pensando em|pensei em|vontade de) morrer\b/, /\b(vou|quero|queria|penso em|pensando em) me matar\b/, /\bme matar\b(?! de)/, /\bsuicid/,
  /\b(tirar|acabar com|dar fim a|por fim a|encerrar) (a )?(minha )?vida\b/, /\bacabar com tudo\b/,
  /\b(me machucar|me ferir|me cortar|automutil|autolesao)/, /\bmelhor sem mim\b/, /\b(sumir|desaparecer) para sempre\b/,
  /\bnao quero mais acordar\b/, /\bnao quero acordar (nunca|mais)\b/, /\bdormir e nao acordar\b/, /\bqueria nao existir\b/, /\bnao quero mais existir\b/,
];
export const temSinalSerio = (texto: string) => { const t = norm(texto); return SINAIS.some((r) => r.test(t)); };

export const MODELOS_GANCHO = [
  "Eu quase não gravei este vídeo, mas hoje eu percebi que…",
  "Se você já sentiu [o que você sente] antes de gravar, este vídeo é para você.",
  "Em poucos minutos, você vai ver [o que o seu vídeo mostra de verdade].",
];

export const VISUALIZACAO = [
  "Respire fundo e solte o ar devagar.",
  "Imagine que o vídeo já está no ar. Passaram algumas horas.",
  "Você abre o YouTube e vê um comentário de alguém que você nunca viu.",
  "Essa pessoa escreveu que o seu vídeo ajudou em alguma coisa.",
  "Leia o comentário com calma, na sua mente. Perceba o que você sente.",
];
