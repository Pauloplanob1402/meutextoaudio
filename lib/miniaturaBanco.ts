// Banco de apoio do Gerar minha thumbnail: fundos, títulos curtos, headlines em fórmula e nomes de canal.
// Tudo escrito para o Sauim (fórmulas próprias, sem copiar textos de terceiros) e sem promessa que não se cumpre.

export const FUNDOS = Array.from({ length: 16 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { id: `fundo-${n}`, src: `/miniaturas/fundos/fundo-${n}.jpg`, nome: `Fundo ${i + 1}` };
});

export const CATEGORIAS = [
  { id: "curiosidade", nome: "Curiosidade" },
  { id: "numero", nome: "Número" },
  { id: "erro", nome: "Erro" },
  { id: "antes", nome: "Antes e depois" },
  { id: "metodo", nome: "Método" },
] as const;
export type CategoriaId = (typeof CATEGORIAS)[number]["id"];

// Títulos curtos (2 a 4 palavras): a miniatura aparece pequena no celular.
export const TITULOS: Record<CategoriaId, string[]> = {
  curiosidade: ["Ninguém te contou", "Você sabia disso?", "Olha o que aconteceu", "O detalhe esquecido", "Por que isso?", "A pergunta de todos"],
  numero: ["3 erros comuns", "5 passos simples", "7 dicas rápidas", "10 ideias", "3 mitos", "5 sinais"],
  erro: ["Pare de errar isso", "Erro de iniciante", "Não faça isso", "O erro mais caro", "Errado há anos", "Cuidado com isso"],
  antes: ["Antes e depois", "Eu testei", "O resultado", "30 dias depois", "Mudou tudo", "Funcionou?"],
  metodo: ["O método simples", "Passo a passo", "Do zero", "O atalho", "Faça assim", "Simples assim"],
};

// Headlines em fórmula: o que está entre [colchetes] a pessoa troca pelo próprio assunto.
export const HEADLINES: Record<CategoriaId, string[]> = {
  curiosidade: [
    "Por que [coisa comum] faz [efeito inesperado]?",
    "O que acontece com [alguém ou algo] depois de [prazo]",
    "O detalhe em [tema] que quase ninguém percebe",
    "Descobri o que [grupo] faz de diferente em [tema]",
    "A pergunta sobre [tema] que todo mundo faz",
  ],
  numero: [
    "[N] formas de [resultado] sem [dor]",
    "[N] erros em [tema] e como evitar cada um",
    "[N] passos para [resultado] em [prazo]",
    "[N] mitos sobre [tema], explicados",
    "[N] sinais de que [situação]",
  ],
  erro: [
    "O erro em [tema] que pode te custar [perda]",
    "Pare de [hábito comum]: faça isto no lugar",
    "Cuidado: [prática comum] pode [risco real]",
    "Se você [ação], talvez esteja errando em [tema]",
    "O que fazer quando [problema] acontece",
  ],
  antes: [
    "Como saí de [antes] para [depois] em [prazo]",
    "Testei [método] por [prazo]: o resultado",
    "[Antes] x [depois]: o que mudou de verdade",
    "O que aprendi em [prazo] de [atividade]",
    "Do zero a [resultado]: meu passo a passo",
  ],
  metodo: [
    "O método de [prazo] para [resultado]",
    "Como [resultado] mesmo [obstáculo]",
    "O passo a passo de [tema] para quem está começando",
    "O que [especialista] faz para [resultado]",
    "O jeito simples de [resultado] sem [dor]",
  ],
};

export const NICHOS = [
  { id: "financas", nome: "Finanças", canais: ["Dinheiro Claro", "Bolso em Dia", "Contas na Mesa", "Renda Simples", "Passo a Passo do Dinheiro"] },
  { id: "saude", nome: "Saúde", canais: ["Corpo em Dia", "Saúde Sem Mistério", "Bem-Estar Real", "Rotina Leve", "Vida Saudável Hoje"] },
  { id: "tecnologia", nome: "Tecnologia", canais: ["Tec Descomplicada", "Clique Certo", "Bit a Bit", "Tela Aberta", "Passo Digital"] },
  { id: "fe", nome: "Fé e reflexão", canais: ["Palavra do Dia", "Luz no Caminho", "Minuto de Fé", "Vida em Propósito", "Coração Aberto"] },
  { id: "carreira", nome: "Carreira e negócios", canais: ["Carreira Clara", "Próximo Passo", "Trabalho com Rumo", "Ideia na Prática", "Negócio do Zero"] },
  { id: "cozinha", nome: "Cozinha", canais: ["Prato Feito Fácil", "Receita na Hora", "Cozinha Sem Medo", "Panela Cheia", "Sabor de Casa"] },
] as const;
