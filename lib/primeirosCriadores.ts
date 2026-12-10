import { LEGAL } from "@/lib/legal";

// Primeiros criadores: grupo pequeno de teste acompanhado de perto.
// A candidatura vira um e-mail pronto; nada é guardado em servidor e o plano
// Criador é liberado manualmente depois da conversa com o fundador.
export const PRIMEIROS_CRIADORES = {
  vagas: 10,
  diasGratis: 60,
  // Proposta para o Paulo aprovar no merge do PR de polimento do front.
  prazoResposta: "até 2 dias úteis",
} as const;

// Sem valor inventado: a condição é combinada antes do fim dos 60 dias.
export const CONDICAO_FUNDADOR =
  "uma condição especial para continuar no plano Criador depois dos 60 dias, definida e comunicada antes do fim do período, sem surpresa e sem obrigação de continuar";

export const TAMANHOS_CANAL = [
  "Ainda não publiquei",
  "Até 100 inscritos",
  "De 101 a 1.000 inscritos",
  "De 1.001 a 10.000 inscritos",
  "Mais de 10.000 inscritos",
] as const;

export type Candidatura = {
  nome: string;
  contato: string;
  canal: string;
  tamanho: string;
  trava: string;
  aceitaContato: boolean;
  permiteDepoimento: boolean;
};

export function candidaturaContent(c: Candidatura): { to: string; subject: string; body: string } {
  const subject = `[Primeiros criadores] ${c.nome.trim()}`;
  const body = [
    "Oi, Sauim! Quero me candidatar a uma das vagas de primeiros criadores.",
    "",
    `Nome: ${c.nome.trim()}`,
    `E-mail ou WhatsApp: ${c.contato.trim()}`,
    `Canal: ${c.canal.trim()}`,
    `Tamanho aproximado do canal: ${c.tamanho}`,
    `Minha maior trava hoje: ${c.trava.trim()}`,
    "",
    `Aceito ser contatado sobre esta candidatura: ${c.aceitaContato ? "sim" : "não"}`,
    `Se a experiência for boa, permito publicar meu nome, canal e depoimento: ${c.permiteDepoimento ? "sim" : "prefiro decidir depois"}`,
    "",
    "Entendi que são 10 vagas, com o plano Criador grátis por 60 dias para quem for escolhido, e que em troca o Sauim pede feedback sincero e uma conversa curta de acompanhamento, sem obrigação de elogiar.",
  ].join("\n");
  return { to: LEGAL.email, subject, body };
}

const enc = encodeURIComponent;

export function candidaturaMailto(c: Candidatura): string {
  const m = candidaturaContent(c);
  return `mailto:${m.to}?subject=${enc(m.subject)}&body=${enc(m.body)}`;
}

export function candidaturaGmail(c: Candidatura): string {
  const m = candidaturaContent(c);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(m.to)}&su=${enc(m.subject)}&body=${enc(m.body)}`;
}

export function candidaturaOutlook(c: Candidatura): string {
  const m = candidaturaContent(c);
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(m.to)}&subject=${enc(m.subject)}&body=${enc(m.body)}`;
}

export function candidaturaPlainText(c: Candidatura): string {
  const m = candidaturaContent(c);
  return `Para: ${m.to}\nAssunto: ${m.subject}\n\n${m.body}`;
}
